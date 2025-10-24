<template>
    <button @click="play_test">Play</button>
    <button @click="stop_test">Stop</button>
    <p class="greeting">{{ greeting }}</p>

</template>

<script>
import Emittery from "emittery";

import "@/assets/style.css";
// import * as ui from "./ui";
import { Engine } from "@/audio/engine";
// import { Midi } from "./midi";
import { Synth, computeFrequency } from "@/audio/synth";

const noteEmitter = new Emittery();
const engine = new Engine();
// const midi = new Midi(noteEmitter);
const synth = new Synth();

export default {
    mounted() {
        // Play note and update indicators
        noteEmitter.on("play", ({ midiNote }) => {
            engine.render(synth.playNote(midiNote));
            ui.setMIDINote(midiNote);
            ui.setFrequency(computeFrequency(midiNote));
        });

        // Stop note
        noteEmitter.on("stop", ({ midiNote }) => {
            engine.render(synth.stopNote(midiNote));
        });

        // Stop all notes
        noteEmitter.on("stopAll", () => {
            engine.render(synth.stopAllNotes());
        });
    },
    data() {
        return {
            greeting: 'Hello World!'
        }
    },
    methods: {
        play_test() {
            console.log("play")
        },
        stop_test() {
            console.log("stop")
        }
    }
}
</script>


<style>
.greeting {
    color: red;
    font-weight: bold;
}
</style>