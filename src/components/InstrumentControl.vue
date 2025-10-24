<template>
    <button v-if="controller != null" @click="change_instrument">{{ instrument }}</button>


</template>

<script>
// import Emittery from "emittery";

// import "@/assets/style.css";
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
        change_instrument() {
            let instrument = this.instrument == 'piano' ? 'guitar' : 'piano'
            this.$store.commit('midi/setInstrument', instrument)
        }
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


    },
    computed: {
        instrument() {
            return this.$store.state.midi.instrument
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