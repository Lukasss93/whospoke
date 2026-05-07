<script setup lang="ts">
import {router} from '@inertiajs/vue3';
import { useHttp } from '@inertiajs/vue3';
import {trans} from "laravel-translator";
import { logout } from "@/routes";

const {
    redirect = null,
    reload = false,
} = defineProps<{
    redirect?: string | null;
    reload?: boolean;
}>();

const http = useHttp({
    redirect: redirect,
});

async function doLogout() {
    if (!reload) {
        router.visit(logout(), {
            method: 'post',
            data: {
                redirect: redirect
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
