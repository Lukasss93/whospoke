import {createInertiaApp} from '@inertiajs/vue3';
import { configureEcho } from '@laravel/echo-vue';
import Vue3Toastify from 'vue3-toastify';
import VueTippy from 'vue-tippy';
import {FontAwesomeIcon} from '@fortawesome/vue-fontawesome';
import {library} from '@fortawesome/fontawesome-svg-core';
import * as faSolidIcons from '@fortawesome/free-solid-svg-icons';
import {MotionPlugin} from '@vueuse/motion';
import VueAnimXYZ from '@animxyz/vue3';
import PrimeVue from 'primevue/config';
import AuraPreset from './preset';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import Tooltip from 'primevue/tooltip';
import CountryFlag from 'vue-country-flag-next';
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

configureEcho({
    broadcaster: 'reverb',
});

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
                theme: {
                    preset: AuraPreset,
                    options: {
                        darkModeSelector: '.dark',
                        cssLayer: {
                            name: 'primevue',
                            order: 'theme, base, primevue, components, utilities'
                        }
                    }
                },
                pt: {
                    button: { root: 'leading-[normal]' },
                    inputtext: { root: 'leading-none' },
                    directives: { tooltip: { text: 'text-xs' } },
                },
                ripple: true
            })
            .use(ConfirmationService)
            .use(ToastService)
            .directive('tooltip', Tooltip);
    },
    progress: {
        color: '#005cd5',
    },
});
