<script setup lang="ts">
const { group, label, value } = defineProps<{
    group: string;
    label: string;
    value: string;
}>();

const selected = defineModel<string>();

const clickOnRadio = () => selected.value = value;

</script>

<template>
    <div class="flex items-center">
        <input class="cursor-pointer" type="radio" :name="group" :value v-model="selected">
        <label class="cursor-pointer text-gray-600 dark:text-gray-400 mx-1" @click="clickOnRadio">
            {{ label }}
        </label>
    </div>
</template>

<style scoped>

</style>
