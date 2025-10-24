<template>
    <div v-if="controller != null">
        Choose your Output Synth
        <select v-model="selected_synth" @change="change_synth">
            <!-- inline object literal -->
            <option v-for="synth in synths" :key="synth" :value="synth">{{ synth }} </option>
            <!-- <option v-for="choice in choices" :value="choice.id">{{ choice.name }}</option> -->
        </select>
        <button v-if="synth == 'elemaudio'" @click="change_instrument">{{ instrument }}</button>
    </div>
</template>

<script>
// import Emittery from "emittery";

// import "@/assets/style.css";
// import * as ui from "./ui";


export default {
    async created() {

    },

    async mounted() {
        this.$store.commit('midi/setSynth', this.selected_synth)

    },
    data() {
        return {
            synths: ["elemaudio", "smplr", "tonejs"],
            selected_synth: "elemaudio"
        }
    },
    methods: {
        change_instrument() {
            let instrument = this.instrument == 'piano' ? 'guitar' : 'piano'
            this.$store.commit('midi/setInstrument', instrument)
        },
        change_synth() {
            console.log("selected_synth", this.selected_synth)
            this.$store.commit('midi/setSynth', this.selected_synth)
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
        synth() {
            return this.$store.state.midi.synth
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