<script setup lang="ts">
import type { Address } from '~/types'
defineProps<{address:Address}>()
const emit=defineEmits<{edit:[];remove:[]}>()
</script>
<template><article class="panel"><strong><AtomsBaseIcon name="pin"/> {{address.name}}</strong><p>{{address.street}}, {{address.district}} / {{address.city}}</p><p>{{address.phone}}</p><div class="inline"><AtomsBaseButton variant="outline" @click="emit('edit')">Düzenle</AtomsBaseButton><AtomsBaseButton variant="ghost" @click="emit('remove')">Sil</AtomsBaseButton></div></article></template>
