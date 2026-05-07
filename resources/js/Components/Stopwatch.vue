<script setup lang="ts">
import {ref} from "vue";
import {useIntervalFn} from '@vueuse/core';
import {calcTime} from "@/Support/Helpers";

const {
    started = null,
    ended = null,
} = defineProps<{
    started?: Date | null;
    ended?: Date | null;
}>();

const time = ref(calcTime(started, ended));

useIntervalFn(() => {
    time.value = calcTime(started, ended);
}, 1000);
</script>

<template>
    <div class="text-3xl font-bold text-black dark:text-white font-mono">{{ time.minutes }}:{{ time.seconds }}</div>
</template>

<style scoped>
</style>
