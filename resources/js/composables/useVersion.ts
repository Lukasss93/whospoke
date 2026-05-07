import {useIntervalFn} from '@vueuse/core';
import {useHttp, usePage} from "@inertiajs/vue3";
import { version } from '@/routes';

export function useVersion() {
    const currentVersion = usePage().props.app.version;

    const http = useHttp<object, { version: string }>();

    useIntervalFn(async () => {
        const response = await http.submit(version());

        if (response.version !== currentVersion) {
            location.reload();
        }

    }, 60000);
}
