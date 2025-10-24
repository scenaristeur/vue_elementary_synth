<script setup>
import MidiControllers from '@/components/MidiControllers.vue';
import InstrumentControl from '@/components/InstrumentControl.vue';
import ComputerKeyboard from '@/components/ComputerKeyboard.vue';
import RecorderLooper from '@/components/RecorderLooper.vue';
import ToneView from '@/views/ToneView.vue';

</script>

<template>
  <main>
    <MidiControllers />
    <InstrumentControl />

    <ToneView />

    <RecorderLooper />
    <ComputerKeyboard />
  </main>
</template>
