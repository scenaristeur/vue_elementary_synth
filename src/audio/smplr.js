import { SplendidGrandPiano, Soundfont } from "smplr";
const context = new AudioContext(); // create the audio context
// const marimba = new SplendidGrandPiano(context); // create and load the instrument
const piano = new SplendidGrandPiano(context, { decayTime: 0.5 });
const marimba = new Soundfont(context, { instrument: "marimba" });

import * as smplr_debug from 'smplr'
console.log(smplr_debug)

// document.getElementById("btn").onclick = () => {
//     context.resume(); // enable audio context after a user interaction
//     marimba.start({ note: 60, velocity: 80 }); // play the note
// };

export class Smplr {
    constructor(instrument = 'piano') {
        // this.voices = [];
        // this.attack = 0.01;
        // this.decay = 0.1;
        // this.sustain = 0.5;
        // this.release = 0.5;
        this.stop_instru = null
        this.instrument = instrument
    }

    playNote(note) {
        console.log("play", note)
        context.resume(); // enable audio context after a user interaction
        if (this.instrument == 'marimba') {
            this.stop_instru = marimba.start({ note: note.midiNote, velocity: 80 }); // play the note
        } else {
            this.stop_instru = piano.start({ note: note.midiNote, velocity: 80/*, time: 5*/, duration: 2 });
        }

        // 
    }
    stopNote(note) {
        console.log("stop", note)
        this.stop_instru();
    }

}