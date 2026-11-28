<script setup lang="ts">
import { Search, RefreshCw, Settings } from "lucide-vue-next";
import { useImportStore } from "../stores/import";
import { useNavStore } from "../stores/navigation";

defineProps<{ search: string; hasFolder: boolean; folderName: string }>();
const emit = defineEmits<{ 'update:search': [value: string]; chooseFolder: []; refresh: []; import: [] }>();
const importStore = useImportStore();
const nav = useNavStore();
</script>
<template>
  <header class="topbar">
    <img src="../assets/spyce-logo.svg" alt="Spyce" class="app-logo"/>
    <label class="search neu-input">
      <Search :size="18"/>
      <input class="search-input" :value="search" @input="emit('update:search', ($event.target as HTMLInputElement).value)" placeholder="Search songs, artists, albums"/>
    </label>
    <div class="actions">
      <button class="theme-btn" aria-label="Refresh library" title="Refresh library" @click="emit('refresh')"><RefreshCw :size="18"/></button>
      <button class="theme-btn settings-btn" :class="{ active: nav.view === 'settings' }" :aria-pressed="nav.view === 'settings'" aria-label="Pengaturan" title="Pengaturan" @click="nav.go('settings')">
        <Settings :size="19"/>
        <span v-if="importStore.downloading" class="import-indicator" title="Import berjalan..."></span>
      </button>
    </div>
  </header>
</template>
<style scoped>
.app-logo{width:34px;height:34px;object-fit:contain;flex:0 0 34px}
.topbar{container:main;min-width:0;height:64px;display:flex;align-items:center;gap:12px;padding:0 var(--page-pad,32px);position:static;flex:none;background:var(--surface-bg);box-shadow:none;transition:box-shadow .2s ease}
.main-container.scrolled .topbar{box-shadow:0 12px 16px -14px rgba(0,0,0,.7)}
.search{display:flex;align-items:center;gap:9px;flex:1 1 180px;min-width:140px;max-width:640px;padding:11px 16px;border-radius:18px;color:var(--text-secondary)}
.neu-input{background:var(--surface-bg);box-shadow:var(--shadow-inset)}
.search:focus-within{box-shadow:inset 8px 8px 16px rgba(0,0,0,.46),inset -8px -8px 16px rgba(255,255,255,.04),0 0 0 2px rgba(255,106,0,.35)}
input{border:0;outline:0;background:transparent;color:var(--text-primary);width:100%}
.search-input,.search-input:focus,.search-input:focus-visible{outline:none;border:none;box-shadow:none;background:transparent}
.actions{display:flex;align-items:center;gap:12px;margin-left:auto;flex:none}
.theme-btn{width:40px;height:40px;display:grid;place-items:center;border-radius:999px;color:var(--text-secondary);border:0;cursor:pointer;background:var(--surface-bg);box-shadow:var(--shadow-raised-sm);position:relative}
.theme-btn:hover,.theme-btn.active{color:var(--accent);box-shadow:var(--shadow-pressed)}
.settings-btn.active{color:var(--accent);box-shadow:var(--shadow-inset)}
.import-indicator{position:absolute;top:6px;right:6px;width:8px;height:8px;background:var(--accent);border-radius:50%;box-shadow:0 0 8px var(--accent);animation:pulse 1.2s infinite}
@keyframes pulse{0%{transform:scale(1);opacity:1}50%{transform:scale(1.4);opacity:.6}100%{transform:scale(1);opacity:1}}
</style>
