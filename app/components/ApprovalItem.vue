<template>
  <li
    class="flex items-center justify-between gap-4 p-3 bg-white rounded-lg shadow-sm"
  >
    <div class="flex items-center gap-6">
      <UCheckbox :model-value="isSelected" @change="$emit('toggle', item.id)" />
      <div>
        <div class="font-semibold">{{ item.name }}</div>
        <div class="text-sm text-gray-500">{{ item.type }}</div>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <UBadge size="md" :label="item.status" :class="badgeExtraClass" />
      <UButton
        v-if="item.status === 'PENDING'"
        size="lg"
        @click="$emit('approve', item.id)"
        color="primary"
      >
        Aprovar
      </UButton>
      <span v-else class="text-sm text-gray-400">—</span>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { ApprovalItem } from "~/stores/approvals";
import { computed, defineProps } from "vue";

const props = defineProps<{ item: ApprovalItem; isSelected: boolean }>();

const badgeExtraClass = computed(() => {
  return props.item.status === "APPROVED"
    ? "bg-green-50 text-green-800 border border-green-100"
    : "bg-gray-50 text-gray-700 border border-gray-100";
});
</script>

<style scoped>
/* nada extra por enquanto */
</style>
