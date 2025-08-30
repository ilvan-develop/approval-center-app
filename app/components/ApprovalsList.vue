<script setup lang="ts">
import { onMounted } from "vue";
import { useApprovalsStore } from "~/stores/approvals";

const store = useApprovalsStore();
const showConfirm = ref(false);
onMounted(() => {
  store.load();
});

const statusOptions = [
  { label: "Todos", value: "ALL" },
  { label: "Pendentes", value: "PENDING" },
  { label: "Aprovados", value: "APPROVED" },
];

function onApproveOne(id: number) {
  store.approveOne(id);
}

function openConfirmModal() {
  showConfirm.value = true;
}

function confirmBulk() {
  store.approveMany([...store.selectedIds]);
  showConfirm.value = false;
}
</script>

<template>
  <UCard class="p-4 space-y-4">
    <!-- Header -->
    <h1 class="text-2xl font-bold text-center">Central de Aprovações</h1>
    <div
      class="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-12"
    >
      <h2 class="text-sm font-bold">Itens para aprovação</h2>

      <div class="flex gap-2 w-full md:w-auto">
        <UInput
          v-model="store.filterText"
          placeholder="Buscar por nome ou tipo..."
          class="w-full md:w-64"
          icon="i-heroicons-magnifying-glass-20-solid"
        />
        <USelect
          v-model="store.filterStatus"
          :items="statusOptions"
          class="w-36"
        />
      </div>
      <hr />
    </div>
    <div class="pl-3 mt-6">
      <UCheckbox
        :model-value="store.allVisibleSelected"
        @update:model-value="store.selectAllVisible"
        label="Selecionar todos"
      />
    </div>
    <!-- Approval Item -->
    <ul class="space-y-2 mt-6">
      <ApprovalItem
        v-for="item in store.filtered"
        :key="item.id"
        :item="item"
        :isSelected="store.selectedIds.includes(item.id)"
        @toggle="store.toggleSelect"
        @approve="onApproveOne"
      />
      <li
        v-if="store.filtered.length === 0"
        class="text-center py-6 text-gray-500"
      >
        Nenhum item encontrado.
      </li>
    </ul>

    <!-- modal -->
    <ConfirmModal
      :count="store.selectedIds.length"
      :show="showConfirm"
      @confirm="confirmBulk"
      @close="showConfirm = false"
    />
    <!-- Bulk Actions -->
    <div
      class="flex flex-col md:flex-row items-center justify-between gap-3 mt-4"
    >
      <div class="flex gap-2">
        <UButton
          color="primary"
          :disabled="store.selectedIds.length === 0"
          @click="openConfirmModal"
        >
          Aprovar Selecionados ({{ store.selectedIds.length }})
        </UButton>

        <UButton color="warning" variant="soft" @click="store.resetToMock">
          Resetar Dados
        </UButton>
      </div>
    </div>
  </UCard>
</template>
