import './bootstrap';
import {createInertiaApp} from '@inertiajs/vue3';
import Vue3Toastify from 'vue3-toastify';
import VueTippy from 'vue-tippy';
import {FontAwesomeIcon} from '@fortawesome/vue-fontawesome';
import {library} from '@fortawesome/fontawesome-svg-core';
import * as faSolidIcons from '@fortawesome/free-solid-svg-icons';
import {MotionPlugin} from '@vueuse/motion';
import VueAnimXYZ from '@animxyz/vue3';
import PrimeVue from 'primevue/config';
import Aura from '@/presets/aura';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import 'vue3-toastify/dist/index.css';
import 'tippy.js/dist/tippy.css';
import 'tippy.js/themes/translucent.css';
import 'tippy.js/themes/material.css';
import 'tippy.js/themes/light-border.css';
import 'tippy.js/themes/light.css';
import '@animxyz/core';
import 'primeicons/primeicons.css';
import Tooltip from 'primevue/tooltip';
import { usePassThrough } from "primevue/passthrough";
import CountryFlag from 'vue-country-flag-next';
import {useVersion} from "@/composables/useVersion";
import AppLayout from "@/layout/AppLayout.vue";

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

library.add(faSolidIcons.faPlay);
library.add(faSolidIcons.faStop);
library.add(faSolidIcons.faRotateLeft);
library.add(faSolidIcons.faXmark);
library.add(faSolidIcons.faPlus);
library.add(faSolidIcons.faEye);
library.add(faSolidIcons.faEyeSlash);
library.add(faSolidIcons.faPlus);
library.add(faSolidIcons.faMinus);
library.add(faSolidIcons.faCircleNotch);
library.add(faSolidIcons.faUser);
library.add(faSolidIcons.faBroadcastTower);

const CustomPreset = usePassThrough(
    Aura,
    {
        directives: {
            tooltip: {
                text: {
                    class: ['!text-xs !py-1 !px-2']
                }
            }
        }
    },
    {
        mergeSections: true,
        mergeProps: true,
    }
);

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: () => AppLayout,
    withApp(app) {
        app.component('font-awesome-icon', FontAwesomeIcon)
            .component('country-flag', CountryFlag)
            .use(MotionPlugin)
            .use(VueAnimXYZ)
            .use(Vue3Toastify, {
                autoClose: 3000,
                theme: 'auto',
            })
            .use(VueTippy)
            .use(PrimeVue, {
                unstyled: true,
                pt: CustomPreset,
                ptOptions: {
                    mergeSections: true,
                    mergeProps: true,
                }
            })
            .use(ConfirmationService)
            .use(ToastService)
            .directive('tooltip', Tooltip);
    },
    progress: {
        color: '#005cd5',
    },
});
