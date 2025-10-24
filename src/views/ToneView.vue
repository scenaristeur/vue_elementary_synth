<template>
    <div>

        <!-- <button @click="playNote">Click me to play note!</button> -->

    </div>



</template>

<script>

import * as Tone from "tone";

export default {
    async created() {

    },

    async mounted() {


    },
    data() {
        return {
            synth: null
        }
    },
    methods: {

        // playNote() {
        //     // create a synth
        //     const synth = new Tone.Synth().toDestination();
        //     // play a note from that synth
        //     synth.triggerAttackRelease("C4", "8n");
        // },
        // stop() {
        //     this.$store.commit('midi/stopRecord')
        // },
        // clean() {
        //     this.$store.commit('midi/cleanRecord')
        // },
        // loop() {
        //     this.$store.commit('midi/loopRecord')
        // }

    },
    computed: {
        // instrument() {
        //     return this.$store.state.midi.instrument
        // },
        controller() {
            return this.$store.state.midi.controller
        },
        // recording() {
        //     return this.$store.state.midi.recording
        // },
        // record() {
        //     return this.$store.state.midi.record
        // },
        // playing() {
        //     return this.$store.state.midi.playing
        // }

    }
}
</script>


<style>
.recording {
    color: red;
    font-weight: bold;
}
</style>