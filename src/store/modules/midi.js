// import Vue from 'vue'
// import idb from '@/api/idb-nodes';
// import { v4 as uuidv4 } from 'uuid';

// const vocab = "https://scenaristeur.github.io/agent/"
import Emittery from "emittery";
import { Engine } from "@/audio/engine";
import { Midi } from "@/midi/midi_manager";
import { Synth, computeFrequency } from "@/audio/synth";
import { Smplr } from "@/audio/smplr";
import { Tonejs } from "@/audio/tonejs";


const noteEmitter = new Emittery({ debug: { name: 'myEmitter1' } });
const engine = new Engine();
const midi = new Midi(noteEmitter);
const synth = new Synth({ instrument: "piano" });
// console.log("noteEmitter", noteEmitter)
const smplr = new Smplr({ instrument: "piano" })
const tonejs = new Tonejs({ instrument: "piano" })

const state = () => ({
    controllers: [],
    controller: null,

    azerty: {
        "q": { name: "C", note: 60 },
        "z": { name: "C#", note: 61 },
        "s": { name: "D", note: 62 },
        "e": { name: "D#", note: 63 },
        "d": { name: "E", note: 64 },
        "f": { name: "F", note: 65 },
        "t": { name: "F#", note: 66 },
        "g": { name: "G", note: 67 },
        "y": { name: "G#", note: 68 },
        "h": { name: "A", note: 69 },
        "u": { name: "A#", note: 70 },
        "j": { name: "B", note: 71 },
        "k": { name: "C", note: 72 },
    },
    recording: false,
    playing: false,
    record: null,
    synths: ["elemaudio", "smplr", "tonejs"],
    synth: 'smplr',
    instruments: [],
    instrument: 'piano',
})

const mutations = {
    setController(state, c) {
        console.log(c)
        state.controller = c != null ? c.split(':')[0] : c
        midi.setController(c)
        this.commit('midi/setSynth', 'smplr')
    },
    setControllers(state, controllers) {
        state.controllers = controllers
        console.log(state.controllers)
    },
    setSynth(state, s) {
        state.synth = s
        switch (s) {
            case "elemaudio":
                state.instruments = synth.instruments
                state.instrument = synth.instrument || synth.instruments[0]
                break;
            case "smplr":
                state.instruments = smplr.instruments
                state.instrument = smplr.instrument || synth.instruments[0]
                break;
            case "tonejs":
                state.instruments = tonejs.instruments
                state.instrument = tonejs.instrument || synth.instruments[0]
                break;

            default:
                break;
        }

    },
    setInstrument(state, i) {
        state.instrument = i
        switch (state.synth) {
            case "elemaudio":
                synth.setInstrument(i)
                break;
            case "smplr":
                smplr.setInstrument(i)
                break;
            case "tonejs":
                tonejs.setInstrument(i)
                break;

            default:
                break;
        }
    },
    startRecord(state) {
        state.recording = true
        this.commit('midi/addToRecord', { start: Date.now() })
    },
    stopRecord(state) {
        state.recording = false
        this.commit('midi/addToRecord', { stop: Date.now() })
    },
    cleanRecord(state) {
        state.record = null
    },
    loopRecord(state) {
        state.playing = true
    },
    addToRecord(state, event) {
        state.record == null ? state.record = [] : ''
        state.record.push(event)
        console.log(event)
    }
}

const actions = {
    async initialize(context) {
        console.log("init midi ")
        await midi.initialize(context);
        await engine.initialize();

    },
    async start(context) {
        await midi.initialize(context);
        await engine.initialize();
        // Play note and update indicators
        noteEmitter.on("play", ({ midiNote, timestamp }) => {
            console.log("play", midiNote)
            if (context.state.recording) {
                context.commit('addToRecord', { timestamp: Date.now(), relative_timestamp: timestamp, midiNote: midiNote, instrument: context.state.instrument })
            }


            switch (context.state.synth) {
                case "elemaudio":
                    engine.render(synth.playNote({ midiNote: midiNote, instrument: context.state.instrument }));
                    break;
                case "smplr":
                    smplr.playNote({ midiNote: midiNote, instrument: context.state.instrument })
                    break;
                case "tonejs":
                    tonejs.playNote({ midiNote: midiNote, instrument: context.state.instrument })
                    break;
                default:
                    break;
            }


            // ui.setMIDINote(midiNote);
            // ui.setFrequency(computeFrequency(midiNote));
        });

        // Stop note
        noteEmitter.on("stop", ({ midiNote, timestamp }) => {
            console.log("stop", midiNote)
            if (context.state.recording) {
                context.commit('addToRecord', { time: timestamp, midiNote: midiNote, instrument: context.state.instrument })
            }




            switch (context.state.synth) {
                case "elemaudio":
                    engine.render(synth.stopNote(midiNote));
                    break;
                case "smplr":
                    smplr.stopNote({ midiNote: midiNote, instrument: context.state.instrument })
                    break;
                case "tonejs":
                    tonejs.stopNote({ midiNote: midiNote, instrument: context.state.instrument })
                    break;
                default:
                    break;
            }



        });

        // Stop all notes
        noteEmitter.on("stopAll", () => {
            console.log("stopall")
            engine.render(synth.stopAllNotes());
        });
    },
    async keyboardPlay(context, key) {
        let n = context.state.azerty[key]
        console.log("play", key, n)
        if (n != undefined) {
            engine.render(synth.playNote({ midiNote: n.note, instrument: context.state.instrument }));
        }

    },
    async keyboardStop(context, key) {
        console.log("stop", key)
        let n = context.state.azerty[key]
        if (n != undefined) {
            engine.render(synth.stopNote(n.note));
        }
    }

    // async pushCommandHistory(context, c) {
    //     context.commit('setCommand', c)
    //     context.commit('pushHistory', c)
    //     if (c.type == "triplet") {
    //         let subjectNode = context.state.nodes.find(x => x.name == c.value.subject)
    //         subjectNode == undefined ? subjectNode = await Vue.prototype.$newNode({ name: c.value.subject }) : ""
    //         if (c.value.predicate.startsWith('.')) {
    //             let p = c.value.predicate.slice(1)
    //             let n = await Vue.prototype.$addProp({ node: subjectNode, propertie: p, value: c.value.object })
    //             await context.dispatch('saveNode', n)
    //             await context.dispatch('getNodes')
    //         }
    //         else {
    //             let objectNode = context.state.nodes.find(x => x.id == c.value.object || x.name == c.value.object)
    //             objectNode == undefined ? objectNode = await Vue.prototype.$newNode({ name: c.value.object }) : ""
    //             let nodes2save = await Vue.prototype.$addLink({ subject: subjectNode, predicate: c.value.predicate, object: objectNode })
    //             nodes2save.forEach(async function (n) {
    //                 await context.dispatch('saveNode', n)
    //             });
    //             await context.dispatch('getNodes') // pose problème de rafraichissement, certainement car on a enlevé __ob & __threeObj
    //         }
    //     }
    // },

}

export default {
    namespaced: true,
    state,
    actions,
    mutations
}
