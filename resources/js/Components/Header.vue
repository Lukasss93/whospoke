<script setup lang="ts">
import ApplicationLogo from "@/Components/ApplicationLogo.vue";
import {computed} from "vue";
import {useDark, useDateFormat, useNow} from "@vueuse/core";
import {Link} from '@inertiajs/vue3';
import {trans} from "laravel-translator";
import { home } from "@/routes";

withDefaults(defineProps<{
    title?: string | null;
}>(), {
    title: trans('app.name'),
});

const isDark = useDark();
const logoColor = computed(() => isDark.value ? 'white' : 'black');
const locale = document.getElementsByTagName('html')[0].getAttribute('lang') || window.fallbackLocale;
const currentTime = useDateFormat(useNow(), 'dddd, DD MMMM YYYY HH:mm:ss', {locales: locale});
</script>

<template>
    <header class="flex flex-col items-center gap-1 pb-4 text-center">
        <div class="flex items-center gap-2">
            <Link :href="home()">
                <ApplicationLogo :color="logoColor" :size="60" class="transition-all duration-300 ease-in-out hover:scale-110"/>
            </Link>
            <h1 class="text-3xl text-black dark:text-white uppercase font-bold">
                {{ title || trans('app.name') }}
            </h1>
        </div>

        <p class="font-mono uppercase font-bold text-gray-600 dark:text-gray-400">{{ currentTime }}</p>
    </header>
</template>

<style scoped>

</style>
