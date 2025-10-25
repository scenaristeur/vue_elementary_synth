import * as Tone from "tone";

// import * as smplr_debug from 'smplr'
// console.log(smplr_debug)

// document.getElementById("btn").onclick = () => {
//     context.resume(); // enable audio context after a user interaction
//     marimba.start({ note: 60, velocity: 80 }); // play the note
// };

export class Tonejs {
    constructor(instrument = 'synth') {
        // this.voices = [];
        // this.attack = 0.01;
        // this.decay = 0.1;
        // this.sustain = 0.5;
        // this.release = 0.5;
        // this.context = new AudioContext(); // create the audio context
        // // const marimba = new SplendidGrandPiano(context); // create and load the instrument
        // this.piano = new SplendidGrandPiano(this.context, { decayTime: 0.5 });
        // this.marimba = new Soundfont(this.context, { instrument: "marimba" });
        // this.stop_instru = null
        // this.instrument = instrument
        this.synth = new Tone.Synth().toDestination();

        this.instruments = ["synth", "synthB", "synthC", "synthD", "synthE"]
        this.instrument = instrument
        this.buildSynth()
    }
    buildSynth() {
        var filter = new Tone.AutoFilter(2, 40, 2.5).toDestination();
        // filter.depth = 1;
        //filter.wet = 1;
        filter.filter.rolloff = -48;
        filter.start();
        this.filter = filter

        var synth = new Tone.Synth({
            oscillator: {
                type: 'sawtooth',

            },
            envelope: {
                attack: 0.001,
                decay: 0.1,
                sustain: .5,
                release: 1
            }
        }).connect(filter);

        var synthB = new Tone.Synth({
            oscillator: {
                type: 'sawtooth',
                detune: -10,

            },
            envelope: {
                attack: 0.001,
                decay: 0.1,
                sustain: .5,
                release: 1
            }
        }).connect(filter);

        var synthC = new Tone.Synth({
            oscillator: {
                type: 'sawtooth',
                detune: +10,

            },
            envelope: {
                attack: 0.001,
                decay: 0.1,
                sustain: .5,
                release: 1
            }
        }).connect(filter);

        var synthD = new Tone.Synth({
            oscillator: {
                type: 'sawtooth',
                detune: -5,

            },
            envelope: {
                attack: 0.001,
                decay: 0.1,
                sustain: .5,
                release: 1
            }
        }).connect(filter);

        var synthE = new Tone.Synth({
            oscillator: {
                type: 'sawtooth',
                detune: -2,

            },
            envelope: {
                attack: 0.001,
                decay: 0.1,
                sustain: .5,
                release: 1
            }
        }).connect(filter);
        this.synths = {
            "synth": synth,
            "synthB": synthB,
            "synthC": synthC,
            "synthD": synthD,
            "synthE": synthE
        }
        this.instrument = "synth"

    }
    setInstrument(i) {
        this.instrument = i
    }
    playNote(note) {
        // create a synth
        console.log("Tone play", note)
        // play a note from that synth

        this.synths[this.instrument].triggerAttackRelease(note.midiNote, "8n");
    }
    // playNote(note) {
    //     console.log("play", note)
    //     this.context.resume(); // enable audio context after a user interaction
    //     if (this.instrument == 'marimba') {
    //         this.stop_instru = this.marimba.start({ note: note.midiNote, velocity: 80 }); // play the note
    //     } else {
    //         this.stop_instru = this.piano.start({ note: note.midiNote, velocity: 80/*, time: 5*/, duration: 2 });
    //     }

    //     // 
    // }
    stopNote(note) {
        console.log("Tone stop", note)
        // this.stop_instru();
    }

}