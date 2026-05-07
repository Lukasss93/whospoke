<script setup lang="ts">
import {router} from '@inertiajs/vue3';
import { useHttp } from '@inertiajs/vue3';
import {trans} from "laravel-translator";
import { logout } from "@/routes";

const props = withDefaults(defineProps<{
    redirect?: string | null;
    reload?: boolean;
}>(), {
    redirect: null,
    reload: false,
});

const http = useHttp({
    redirect: props.redirect,
});

async function doLogout() {
    if (!props.reload) {
        router.visit(logout(), {
            method: 'post',
            data: {
                redirect: props.redirect
            }
        });
        return;
    }

    await http.submit(logout());
    location.reload();
}

</script>

<template>
    <button class="text-red-500 hover:underline" @click="doLogout">
        {{ trans('app.logout') }}
    </button>
</template>
