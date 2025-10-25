<template>

    <div v-if="controller != null">

        <button @click="start">{{ controller }}</button>
    </div>
    <div v-else>
        If you got a midi controller, plug it now and press
        <button @click="start">Start</button><br>
        then choose your input midi controller : <br>
        <button v-for="c of controllers" :key="c" @click="choose" :value="c">{{ c }}</button>
    </div>
</template>

<script>

export default {
    async mounted() {
        this.$store.dispatch('midi/initialize')

    },
    data() {
        return {
            greeting: 'Hello World!',
        }
    },
    methods: {
        async start() {
            this.$store.commit('midi/setController', null)
            this.$store.dispatch('midi/start')
        },
        choose(e) {
            let cont = e.target.value
            console.log(cont)
            this.$store.commit('midi/setController', cont)
        }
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