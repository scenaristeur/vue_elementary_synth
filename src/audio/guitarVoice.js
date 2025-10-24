/**
@typedef {import('@elemaudio/core').ElemNode} ElemNode
*/

import { el } from "@elemaudio/core";

export class GuitarVoice {
    constructor(key, gate, freq, attack = 0.01, decay = 0.2, sustain = 0.3, release = 1, position = 0) {
        this.key = key;
        this.gate = gate;
        this.freq = freq;
        this.attack = attack;
        this.decay = decay;
        this.sustain = sustain;
        this.release = release;
        this.position = position;
    }

    updateParams(params) {
        console.log("voice", params)
        if (params.attack !== undefined) this.attack = params.attack;
        if (params.decay !== undefined) this.decay = params.decay;
        if (params.sustain !== undefined) this.sustain = params.sustain;
        if (params.release !== undefined) this.release = params.release;
    }

    generate() {
        // console.log("Voice:", this);
        // console.log("Gate:", this.gate);
        // console.log("Freq:", this.freq);
        // console.log("Key:", this.key);
        let type = "distorted"
        const gateNode = el.const({ key: `${this.key}:gate`, value: this.gate });

        let guitarSound;

        switch (type) {
            case 'physical':
                // does not work ??
                guitarSound = this.physicalGuitar(this.freq, gateNode);
                break;
            case 'distorted':
                guitarSound = this.distortedGuitar(this.freq, gateNode);
                break;
            case 'acoustic':
                guitarSound = this.acousticGuitar(this.freq, gateNode);
                break;
            default:
                guitarSound = this.guitarBasic(this.freq, gateNode);
        }

        // core.render(guitarSound);
        return guitarSound



        // const freqNode = el.const({ key: `${this.key}:freq`, value: this.freq });
        // // const positionNode = el.const({ key: `${this.key}:position`, value: this.position });

        // // ADSR envelope
        // const env = el.adsr(
        //     this.attack,
        //     this.decay,
        //     this.sustain,
        //     this.release,
        //     gateNode,
        // );
        // console.log("ADSR Env Attack:", this.attack);
        // console.log("ADSR Env Decay:", this.decay);
        // console.log("ADSR Env Sustain:", this.sustain);
        // console.log("ADSR Env Release:", this.release);
        // console.log("ADSR Env Gate:", gateNode);

        // // Piano waveform approximation
        // // const waveform = el.add(
        // //     el.cycle(freqNode),
        // //     el.mul(1, el.cycle(el.mul(freqNode, 2))),
        // //     el.mul(0.5, el.cycle(el.mul(freqNode, 6))),
        // //     el.mul(0.25, el.cycle(el.mul(freqNode, 4)))
        // // );
        // const osc = el.cycle(this.freq);
        // // const env = el.adsr(0.01, 0.2, 0.3, 1.0, el.train(duration));

        // // Filtre pour adoucir le son
        // const filtered = el.lowpass(800, 0.7, osc);

        // // const waveform = el.mul(filtered, env);
        // // Modulate frequency based on position
        // // const modulatedFreqNode = el.add(freqNode, el.mul(0.1, positionNode));
        // // console.log("Waveform:", waveform);

        // // Use positionNode to adjust the waveform or any other aspect if needed
        // // For now, we'll just return the waveform multiplied by the gate and envelope
        // //return el.mul(gateNode, el.mul(env, el.cycle(modulatedFreqNode)));
        // return el.mul(gateNode, el.mul(filtered, env))
    }

    guitarBasic(freq, gateNode) {
        // Oscillateur avec forme d'onde riche
        const osc = el.cycle(freq);

        // Enveloppe ADSR pour l'attaque rapide et décroissance
        const env = el.adsr(0.01, 0.2, 0.3, 1.0, gateNode);

        // Filtre pour adoucir le son
        const filtered = el.lowpass(800, 0.7, osc);

        return el.mul(filtered, env);
    }

    physicalGuitar(freq, gateNode) {
        // Modèle Karplus-Strong pour cordes pincées
        const noise = el.noise();
        const delayTime = el.div(1, freq);

        // Filtre de feedback pour la résonance
        // const filter = el.lowpass(2000, 0.95);

        // Delay avec feedback pour la vibration de corde
        const delayLine = el.delay(
            { size: 44100 },
            el.ms2samps(delayTime),
            el.mul(noise, 0.3),
            0.1 // au pif ?
        );

        const env = el.adsr(0.005, 0.3, 0, 1.0, gateNode);

        return el.mul(delayLine, env);
    }

    distortedGuitar(freq, gateNode, drive = 2.0) {
        // Multiple oscillateurs pour plus de richesse
        const osc1 = el.cycle(freq);
        const osc2 = el.cycle(el.mul(freq, 1.01)); // Légère désynchronisation
        const osc3 = el.cycle(el.mul(freq, 2.00)); // Octave
        const osc4 = el.cycle(el.mul(freq, 3.00)); // Quinte

        const mixed = el.add(osc1, el.mul(osc2, 0.3), el.mul(osc3, 0.2), el.mul(osc4, 0.1));

        // Distorsion douce
        const distorted = el.tanh(el.mul(mixed, drive));

        const env = el.adsr(0.02, 0.4, 0.5, 1.5, gateNode);
        const filtered = el.lowpass(1200, 0.8, distorted);

        return el.mul(filtered, env);
    }
    acousticGuitar(freq, gateNode) {
        // Corps de résonance avec réverbération
        const mainOsc = el.cycle(freq);

        // Résonances supplémentaires pour le corps
        const bodyResonance1 = el.cycle(el.mul(freq, 0.5));
        const bodyResonance2 = el.cycle(el.mul(freq, 1.5));

        const body = el.add(
            el.mul(mainOsc, 0.7),
            el.mul(bodyResonance1, 0.2),
            el.mul(bodyResonance2, 0.1)
        );

        // Réverbération courte pour l'acoustique
        // const reverb = el.convolve(
        //     { path: 'impulses/small_room.wav' },
        //     body
        // );

        const env = el.adsr(0.05, 1.0, 0.3, 2.0, gateNode);
        const dryWet = /*el.add(*/el.mul(body, 0.7)/*, el.mul(reverb, 0.3))*/;

        return el.mul(dryWet, env);
    }
}
