<template>
    <button class="btn" :style="{background: props.background}">
        here is my button -- text change
    </button>
</template>

<style scoped>
    .btn {
        background: aqua;
        color: black;
    }
</style>

<script setup lang="ts">
const props = defineProps<{
    background?: string;
}>()
</script>