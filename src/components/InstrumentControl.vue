<template>
    <div v-if="controller != null">
        Choose your Output Synth
        <select v-model="selected_synth" @change="change_synth">
            <!-- inline object literal -->
            <option v-for="synth in synths" :key="synth" :value="synth">{{ synth }} </option>
            <!-- <option v-for="choice in choices" :value="choice.id">{{ choice.name }}</option> -->
        </select>

        <select v-model="selected_instrument" @change="change_instrument">
            <!-- inline object literal -->
            <option v-for="instrument in instruments" :key="instrument" :value="instrument">{{ instrument }} </option>
            <!-- <option v-for="choice in choices" :value="choice.id">{{ choice.name }}</option> -->
        </select>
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
            // selected_synth: "elemaudio",
            // selected_instrument: "guitar"
        }
    },
    methods: {
        change_instrument() {
            // let instrument = this.instrument == 'piano' ? 'guitar' : 'piano'
            console.log("selected_instrument", this.selected_instrument)
            this.$store.commit('midi/setInstrument', this.selected_instrument)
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
    watch: {
        synth(s) {
            this.selected_synth = s
        },
        instrument(i) {
            this.selected_instrument = i
        }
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
        synths() {
            return this.$store.state.midi.synths
        },
        instruments() {
            return this.$store.state.midi.instruments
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