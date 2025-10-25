/**
@typedef {import('@elemaudio/core').ElemNode} ElemNode
*/

import { el } from "@elemaudio/core";
import { PianoVoice } from "./pianoVoice.js";
import { GuitarVoice } from "./guitarVoice.js";

export class Synth {
    constructor(instrument = 'piano') {
        this.voices = [];
        this.attack = 0.01;
        this.decay = 0.1;
        this.sustain = 0.5;
        this.release = 0.5;
        this.instruments = ["piano", "guitar"]
        this.instrument = instrument
    }
    /** Play a note. Adds note to voices and limits polyphony
     * to eight voices by dropping oldest voices.
     *
     * @param {number} midiNote The note to play.
     * @returns {ElemNode}
     */
    playNote({ midiNote, instrument = 'piano' }) {
        const key = `v${midiNote}`;
        const freq = computeFrequency(midiNote);
        this.instrument = instrument
        // Add note to voices after removing previous instances.
        this.voices = this.voices
            .filter((voice) => voice.key !== key)
            .concat(this.instrument === 'piano' ?
                new PianoVoice(key, 1, freq, this.attack, this.decay, this.sustain, this.release)
                : new GuitarVoice(key, 1, freq))
            // : new GuitarVoice(key, 1, freq, this.attack * 2, this.decay * 2, this.sustain * 2, this.release * 2))
            .slice(-8);
        console.log(this.voices)

        return synth(this.voices);
    }
    setInstrument(i) {
        this.instrument = i
    }

    /** Stop a note. Return silence if last note.
     *
     * @param {number} midiNote The note to stop.
     * @returns {ElemNode}
     */
    stopNote(midiNote) {
        const key = `v${midiNote}`;
        this.voices = this.voices.filter((voice) => voice.key !== key);

        if (this.voices.length > 0) {
            return synth(this.voices);
        } else {
            return silence();
        }
    }

    /** Remove all voices and return silence.
     *
     * @returns {ElemNode}
     */
    stopAllNotes() {
        this.voices = [];

        return silence();
    }
}

/** Compute frequency using 12-tone equal temperament.
 *
 * @param {number} midiNote
 * @returns {number}
 */
export function computeFrequency(midiNote) {
    return 440 * 2 ** ((midiNote - 69) / 12);
}

/** Sum voices and reduce overall amplitude.
 *
 * @param {ElemNode} voices
 * @returns {ElemNode}
 */
/** Sum voices and reduce overall amplitude.
 *
 * @param {PianoVoice[]} voices
 * @returns {ElemNode}
 */
function synth(voices) {
    return el.mul(el.add(...voices.map((voice) => voice.generate())), 0.1);
}


// /** Create a single saw voice with a key, gate, and frequency.
//  *
//  * @param {number} voice.gate The voice gate, expected to be 0 or 1.
//  * @param {number} voice.freq The voice frequency.
//  * @param {string} voice.key The node key. Associated with the MIDI note, for example "v69".
//  * @returns {ElemNode}
//  */
// function synthVoice(voice) {
//   return el.mul(
//     el.const({ key: `${voice.key}:gate`, value: voice.gate }),
//     el.blepsaw(el.const({ key: `${voice.key}:freq`, value: voice.freq })),
//   );
// }

/** Create silence. We render silence when no voices are active.
 *
 * @returns {ElemNode}
 */
function silence() {
    return el.const({ key: "silence", value: 0 });
}
