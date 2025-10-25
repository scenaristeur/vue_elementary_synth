import { SplendidGrandPiano, Soundfont, Mellotron } from "smplr";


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
        this.context = new AudioContext(); // create the audio context
        // const marimba = new SplendidGrandPiano(context); // create and load the instrument
        this.piano = new SplendidGrandPiano(this.context, { decayTime: 0.5 });
        this.marimba = new Soundfont(this.context, { instrument: "marimba" });
        this.electric_guitar_jazz = new Soundfont(this.context, { instrument: "electric_guitar_jazz" });
        this.mkii_brass = new Mellotron(this.context, { instrument: "MKII BRASS" });

        this.stop_instru = null
        this.instrument = instrument
        this.instruments = ["piano", "marimba", "electric_guitar_jazz", "mkii_brass"]
        this.buildInstruments()
    }
    buildInstruments() {
        let getSoundfontNames = smplr_debug.getSoundfontNames()
        let getDrumMachineNames = smplr_debug.getDrumMachineNames()
        let getElectricPianoNames = smplr_debug.getElectricPianoNames()
        let getMalletNames = smplr_debug.getMalletNames()
        let getMellotronNames = smplr_debug.getMellotronNames()
        let getSmolkenNames = smplr_debug.getSmolkenNames()
        let getSoundfontKits = smplr_debug.getSoundfontKits()
        let getVersilianInstruments = smplr_debug.getVersilianInstruments()

        console.log(
            getDrumMachineNames,
            getElectricPianoNames,
            getMalletNames,
            "mellotronnames :", getMellotronNames,
            "smolken :", getSmolkenNames,
            getSoundfontKits,
            getSoundfontNames,
            "versilian:", getVersilianInstruments,
        )
    }
    setInstrument(i) {
        this.instrument = i
    }
    playNote(note) {
        console.log("play", note)
        this.context.resume(); // enable audio context after a user interaction

        switch (this.instrument) {
            case "marimba":
                this.stop_instru = this.marimba.start({ note: note.midiNote, velocity: 80 }); // play the note
                break;
            case "piano":
                this.stop_instru = this.piano.start({ note: note.midiNote, velocity: 80/*, time: 5*/, duration: 2 });
                break;
            case "electric_guitar_jazz":
                this.stop_instru = this.electric_guitar_jazz.start({ note: note.midiNote, velocity: 80 }); // play the note
                break;
            case "mkii_brass":
                this.stop_instru = this.mkii_brass.start({ note: note.midiNote, velocity: 80 }); // play the note
                break;

            default:
                break;
        }

        // 
    }
    stopNote(note) {
        console.log("stop", note)
        this.stop_instru(note.midiNote);
    }

}