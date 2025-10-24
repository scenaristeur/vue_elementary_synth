import * as Tone from "tone";

// import * as smplr_debug from 'smplr'
// console.log(smplr_debug)

// document.getElementById("btn").onclick = () => {
//     context.resume(); // enable audio context after a user interaction
//     marimba.start({ note: 60, velocity: 80 }); // play the note
// };

export class Tonejs {
    constructor(instrument = 'piano') {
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
    }

    playNote(note) {
        // create a synth
        console.log("Tone play", note)
        // play a note from that synth
        this.synth.triggerAttackRelease(note.midiNote, "8n");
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