<template>
  <UModal
    :open="show"
    :close="{ onClick: () => emit('close', false) }"
    :ui="{ footer: 'justify-end' }"
  >
    <template #header>
      <h3 class="text-lg font-semibold">Confirmar aprovação</h3>
    </template>
    
    <template #footer>
      <div class="flex justify-end gap-2">
        <UButton @click="onClose" variant="outline">Cancelar</UButton>
        <UButton color="success" @click="onConfirm">Confirmar</UButton>
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { defineProps, defineEmits, ref, watch } from "vue";

const props = defineProps<{ count: number; show: boolean }>();
const emit = defineEmits(["confirm", "close"]);

function onConfirm() {
  emit("confirm");
}

function onClose() {
  emit("close");
}
</script>
