import {PageProps as InertiaPageProps} from '@inertiajs/core';
import {PageProps as AppPageProps} from './';
import Echo from "laravel-echo";
//import {Config} from "laravel-translator/translator";

declare global {
    interface Window {
        Echo: Echo;
    }
}

declare module '@inertiajs/core' {
    interface PageProps extends InertiaPageProps, AppPageProps {}
}
