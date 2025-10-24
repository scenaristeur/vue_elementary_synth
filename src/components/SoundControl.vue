<template>
    <button @click="play_test">Play</button>
    <button @click="stop_test">Stop</button>
    <button @click="stop_all_test">Stop All</button>
    <p class="greeting">{{ greeting }}</p>

</template>

<script>
// import Emittery from "emittery";

import "@/assets/style.css";
// import * as ui from "./ui";


export default {
    async created() {

    },

    async mounted() {


    },
    data() {
        return {
            greeting: 'Hello World!'
        }
    },
    methods: {
        // play_test() {
        //     console.log("play")
        //     engine.render(synth.playNote(60));
        // },
        // stop_test() {
        //     console.log("stop")
        //     engine.render(synth.stopNote(60));
        // },
        // stop_all_test() {
        //     engine.render(synth.stopAllNotes());
        // },


    }
}
</script>


<style>
.greeting {
    color: red;
    font-weight: bold;
}
</style>