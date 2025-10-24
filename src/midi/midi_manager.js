import { WebMidi } from "webmidi";

export class Midi {
  noteEmitter;
  selectedInput;

  constructor(noteEmitter) {
    this.noteEmitter = noteEmitter;
    this.selectedInput = null;
  }

  /** Initialize MIDI. Note that we cannot do this in this constructor because
   * we need async for WebMidi.
   *
   * @callback displayControllers Callback to update displayed controllers.
   * @returns {void}
   */
  async initialize(vuexContext) {
    try {
      await WebMidi.enable();
      vuexContext.commit('setControllers', this.#getInputNames())
      // displayControllers(this.#getInputNames(), this.selectedInput?.name);

      WebMidi.addListener("connected", () => {
        // displayControllers(this.#getInputNames(), this.selectedInput?.name);
        console.log(this.#getInputNames())
        vuexContext.commit('setControllers', this.#getInputNames())
      });

      WebMidi.addListener("disconnected", () => {
        // displayControllers(this.#getInputNames(), this.selectedInput?.name);
        console.log(this.#getInputNames())
        vuexContext.commit('setControllers', this.#getInputNames())
      });
    } catch (err) {
      console.error("WebMidi could not be initialized:", err);
    }
  }

  /** Set the active controller by wiring it up to the note emitter.
   *
   * @param {string} name The name of the selected controller.
   * @returns {void}
   */
  setController(controller) {

    // Stop any active notes
    this.noteEmitter.emit("stopAll");

    // Remove listeners from the previous input
    if (this.selectedInput) {
      this.selectedInput.removeListener("noteon");
      this.selectedInput.removeListener("noteoff");
    }
    if (controller != null) {
      // Set the new input
      this.selectedInput = WebMidi.getInputByName(controller);

      // Add note on listener
      this.selectedInput.addListener("noteon", (event) => {
        const midiNote = event.note.number;
        console.log("on", midiNote, event)
        // this.noteEmitter.emit("play", { midiNote });
        this.noteEmitter.emit("play", { midiNote: midiNote, instrument: "piano", timestamp: event.timestamp });
        // this.noteEmitter.emit("play", { midiNote: midiNote, instrument: "guitar" });
      });

      // Add note off listener
      this.selectedInput.addListener("noteoff", (event) => {
        const midiNote = event.note.number;
        console.log("off", midiNote)
        this.noteEmitter.emit("stop", { midiNote: midiNote, timestamp: event.timestamp });
      });

      // other listener 
      this.selectedInput.addListener("*", (event) => {
        console.log("######event######", event)
      });
    }
  }

  /** Get WebMidi input names.
   *
   * @returns {string[]} The input names.
   */
  #getInputNames() {
    return WebMidi.inputs.map((input) => input.name).filter((name) => !name.includes("output"))
  }
}
