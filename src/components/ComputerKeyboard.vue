<template>

    <div>
        pressed : {{ pressed }}<br>
        </br>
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
        }
    </div>
</template>

<script>

export default {
    async mounted() {
        document.addEventListener("keydown", (e) => {
            if (e.defaultPrevented) {
                return; // Do nothing if the event was already processed
            }
            if (!e.repeat) {
                // console.log(`Key "${e.key}" pressed [event: keydown] ${e.keyc}`);
                this.pressed.add(e.key)
                this.$store.dispatch('midi/keyboardPlay', e.key)
            }
            // else {
            //     console.log(`Key "${e.key}" repeating [event: keydown]`);

            // }
            e.preventDefault();
        });
        document.addEventListener("keyup", (e) => {
            if (e.defaultPrevented) {
                return; // Do nothing if the event was already processed
            }
            // console.log(`Key "${e.key}" pressed [event: keyup]`);
            this.pressed.delete(e.key)
            this.$store.dispatch('midi/keyboardStop', e.key)
            e.preventDefault();
        });


        // window.addEventListener("keydown", (event) => {
        //     if (event.defaultPrevented) {
        //         return; // Do nothing if the event was already processed
        //     }

        //     switch (event.key) {
        //         case "ArrowDown":
        //             console.log("down")
        //             // Do something for "down arrow" key press.
        //             break;
        //         case "ArrowUp":
        //             console.log("up")
        //             // Do something for "up arrow" key press.
        //             break;
        //         case "ArrowLeft":
        //             console.log("left")
        //             // Do something for "left arrow" key press.
        //             break;
        //         case "ArrowRight":
        //             console.log("right")
        //             // Do something for "right arrow" key press.
        //             break;
        //         case "Enter":
        //             console.log("enter")
        //             // Do something for "enter" or "return" key press.
        //             break;
        //         case " ":
        //             console.log("space")
        //             // Do something for "space" key press.
        //             break;
        //         case "Escape":
        //             console.log("escape")
        //             // Do something for "esc" key press.
        //             break;
        //         default:
        //             console.log("other ", event.key)
        //             return; // Quit when this doesn't handle the key event.
        //     }

        //     // Cancel the default action to avoid it being handled twice
        //     event.preventDefault();
        // });

    },
    data() {
        return {
            greeting: 'Hello World!',
            pressed: new Set()
        }
    },
    methods: {

        // async start() {
        //     this.$store.commit('midi/setController', null)
        //     this.$store.dispatch('midi/start')
        // },
        // choose(e) {
        //     let cont = e.target.value
        //     console.log(cont)
        //     this.$store.commit('midi/setController', cont)
        // }
    },
    computed: {
        // controllers() {
        //     return this.$store.state.midi.controllers
        // },
        // controller() {
        //     return this.$store.state.midi.controller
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