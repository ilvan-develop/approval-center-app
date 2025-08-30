// stores/approvals.ts
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export type ApprovalStatus = "PENDING" | "APPROVED";
export type ApprovalItem = {
  id: number;
  name: string;
  type: string;
  status: ApprovalStatus;
};

const MOCK_DATA: ApprovalItem[] = [
  { id: 1, name: "Empresa A", type: "Startup", status: "PENDING" },
  { id: 2, name: "Empresa B", type: "ONG", status: "PENDING" },
  { id: 3, name: "Empresa C", type: "Privada", status: "APPROVED" },
];

const STORAGE_KEY = "approvals:v1";

export const useApprovalsStore = defineStore("approvals", () => {
  // --- state ---
  const items = ref<ApprovalItem[]>([]);
  const selectedIds = ref<number[]>([]);
  const filterText = ref("");
  const filterStatus = ref<"ALL" | ApprovalStatus>("ALL");

  // --- getters ---
  const pendingCount = computed(
    () => items.value.filter((i) => i.status === "PENDING").length
  );

  const filtered = computed(() => {
    const text = filterText.value.trim().toLowerCase();
    return items.value.filter((it) => {
      if (filterStatus.value !== "ALL" && it.status !== filterStatus.value)
        return false;
      if (!text) return true;
      return (
        it.name.toLowerCase().includes(text) ||
        it.type.toLowerCase().includes(text)
      );
    });
  });

  const allVisibleSelected = computed(() => {
    const visibleIds = filtered.value.map((i) => i.id);
    return (
      visibleIds.length > 0 &&
      visibleIds.every((id) => selectedIds.value.includes(id))
    );
  });

  // --- actions ---
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) items.value = JSON.parse(raw);
      else items.value = MOCK_DATA;
    } catch (e) {
      items.value = MOCK_DATA;
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value));
    } catch (e) {}
  }

  function approveOne(id: number) {
    const it = items.value.find((i) => i.id === id);
    if (it && it.status !== "APPROVED") {
      it.status = "APPROVED";
      persist();
    }
  }

  function approveMany(ids: number[]) {
    let changed = false;
    ids.forEach((id) => {
      const it = items.value.find((i) => i.id === id);
      if (it && it.status !== "APPROVED") {
        it.status = "APPROVED";
        changed = true;
      }
    });
    if (changed) persist();
    selectedIds.value = [];
  }

  function toggleSelect(id: number) {
    const idx = selectedIds.value.indexOf(id);
    if (idx === -1) selectedIds.value.push(id);
    else selectedIds.value.splice(idx, 1);
  }

  function selectAllVisible() {
    const visibleIds = filtered.value.map((i) => i.id);
    const allSelected = visibleIds.every((id) =>
      selectedIds.value.includes(id)
    );

    if (allSelected) {
      // remove visíveis
      selectedIds.value = selectedIds.value.filter(
        (id) => !visibleIds.includes(id)
      );
    } else {
      // adiciona visíveis ausentes
      visibleIds.forEach((id) => {
        if (!selectedIds.value.includes(id)) selectedIds.value.push(id);
      });
    }
  }

  function resetToMock() {
    items.value = MOCK_DATA.map((i) => ({ ...i }));
    selectedIds.value = [];
    filterText.value = "";
    filterStatus.value = "ALL";
    persist();
  }

  // --- return API ---
  return {
    // state
    items,
    selectedIds,
    filterText,
    filterStatus,

    // getters
    pendingCount,
    filtered,
    allVisibleSelected,

    // actions
    load,
    persist,
    approveOne,
    approveMany,
    toggleSelect,
    selectAllVisible,
    resetToMock,
  };
});
