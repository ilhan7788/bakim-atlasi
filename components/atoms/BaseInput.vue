<script setup lang="ts">
withDefaults(defineProps<{type?:string;placeholder?:string;id?:string;autocomplete?:string}>(),{type:'text'})
const model=defineModel<string>({default:''})
</script>
<template><input :id="id" v-model="model" :type="type" :placeholder="placeholder" :autocomplete="autocomplete" class="input"></template>
