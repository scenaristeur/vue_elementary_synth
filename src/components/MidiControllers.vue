<template>
    <button @click="start">Start</button>
    <div v-if="controller != null">
        {{ controller }}
    </div>
    <div v-else>
        <button v-for="c of controllers" :key="c" @click="choose" :value="c">{{ c }}</button>
    </div>


</template>

<script>
// import Emittery from "emittery";

// import "@/assets/style.css";
// // import * as ui from "./ui";
// import { Engine } from "@/audio/engine";
// import { Midi } from "@/midi/midi";
// import { Synth, computeFrequency } from "@/audio/synth";

// const noteEmitter = new Emittery();
// const engine = new Engine();
// const midi = new Midi(noteEmitter);
// const synth = new Synth();

export default {
    async mounted() {
        this.$store.dispatch('midi/initialize')
        // await midi.initialize(this.displayControllers);
        // await engine.initialize();
        // // Play note and update indicators
        // noteEmitter.on("play", ({ midiNote }) => {
        //     engine.render(synth.playNote(midiNote));
        //     ui.setMIDINote(midiNote);
        //     ui.setFrequency(computeFrequency(midiNote));
        // });

        // // Stop note
        // noteEmitter.on("stop", ({ midiNote }) => {
        //     engine.render(synth.stopNote(midiNote));
        // });

        // // Stop all notes
        // noteEmitter.on("stopAll", () => {
        //     engine.render(synth.stopAllNotes());
        // });
    },
    data() {
        return {
            greeting: 'Hello World!',
            // controllers: ['1', '2'],
            // selected: null
        }
    },
    methods: {
        async start() {
            this.$store.commit('midi/setController', null)
            this.$store.dispatch('midi/start')
            // console.log("play")
            // engine.render(synth.playNote(60));
        },
        choose(e) {
            let cont = e.target.value
            console.log(cont)
            this.$store.commit('midi/setController', cont)
        }
        // stop_test() {
        //     console.log("stop")
        //     engine.render(synth.stopNote(60));
        // },
        // stop_all_test() {
        //     engine.render(synth.stopAllNotes());
        // },

    },
    computed: {
        controllers() {
            return this.$store.state.midi.controllers
        },
        controller() {
            return this.$store.state.midi.controller
        },
    }
}
</script>


<style>
.greeting {
    color: red;
    font-weight: bold;
}
</style>