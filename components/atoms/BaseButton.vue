<script setup lang="ts">
withDefaults(defineProps<{type?:'button'|'submit';variant?:'primary'|'outline'|'ghost';disabled?:boolean}>(),{type:'button',variant:'primary',disabled:false})
</script>
<template><button :type="type" :disabled="disabled" class="btn" :class="variant"><slot /></button></template>
