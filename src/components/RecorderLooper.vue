<template>
    <div v-if="controller != null" :class="recording ? 'recording' : ''">


        <fieldset>
            <legend>Recorder Looper <span v-if="recording"> 🔴REC</span> <span v-if="playing"> ▶ PLAY</span></legend>

            <button @click="start" v-if="!recording">Record</button>
            <button @click="stop" v-if="recording">Stop Record</button>
            <button @click="loop" v-if="!recording && record != undefined && record.length > 0">Loop</button>
            <button @click="clean" v-if="record != undefined && record.length > 0">Clean</button>
            <button @click="download" v-if="record != undefined && record.length > 0" disabled>Download</button>
            <button @click="upload" disabled>Upload</button>
        </fieldset>
        <div>
            {{ record }}
        </div>
    </div>



</template>

<script>
// import Emittery from "emittery";


// import * as ui from "./ui";


export default {
    async created() {

    },

    async mounted() {


    },
    data() {
        // return {
        //     greeting: 'Hello World!'
        // }
    },
    methods: {
        start() {
            this.$store.commit('midi/startRecord')
        },
        stop() {
            this.$store.commit('midi/stopRecord')
        },
        clean() {
            this.$store.commit('midi/cleanRecord')
        },
        loop() {
            this.$store.commit('midi/loopRecord')
        }
        // change_instrument() {
        //     let instrument = this.instrument == 'piano' ? 'guitar' : 'piano'
        //     this.$store.commit('midi/setInstrument', instrument)
        // }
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
        // instrument() {
        //     return this.$store.state.midi.instrument
        // },
        controller() {
            return this.$store.state.midi.controller
        },
        recording() {
            return this.$store.state.midi.recording
        },
        record() {
            return this.$store.state.midi.record
        },
        playing() {
            return this.$store.state.midi.playing
        }

    }
}
</script>


<style>
.recording {
    color: red;
    font-weight: bold;
}
</style>