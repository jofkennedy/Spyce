<script setup lang="ts">
import { ref, watch } from "vue";
import { FolderOpen, RefreshCw, Download, ArrowLeft } from "lucide-vue-next";
import { useLibraryStore } from "../stores/library";
import { useImportStore } from "../stores/import";
import { useNavStore } from "../stores/navigation";

const library = useLibraryStore();
const importStore = useImportStore();
const nav = useNavStore();

const headingRef = ref<HTMLElement | null>(null);

const emit = defineEmits<{ chooseFolder: []; refresh: [] }>();

async function startImport() {
  await importStore.startImport(library.folder, async () => {
    emit("refresh");
  });
}

watch(() => nav.view, (view) => {
  if (view === "settings") {
    setTimeout(() => headingRef.value?.focus(), 50);
  }
});
</script>
<template>
  <div class="settings-page">
    <div class="settings-inner">
      <div class="header-row">
        <button class="back-link" @click="nav.back()"><ArrowLeft :size="16"/> Kembali</button>
      </div>
      <h1 tabindex="-1" ref="headingRef" class="settings-title">Pengaturan</h1>

      <section class="card neu-card">
        <h2>Folder musik</h2>
        <div class="folder-content">
          <div class="folder-info">
            <span class="path" :title="library.folder || ''">{{ library.folder ? library.folder : 'Belum ada folder musik' }}</span>
            <small v-if="library.folder">{{ library.tracks.length }} lagu</small>
          </div>
          <div class="folder-actions">
            <button class="neu-button primary" @click="emit('chooseFolder')">
              <FolderOpen :size="16"/> Browse...
            </button>
            <button class="neu-button" :disabled="!library.folder" @click="emit('refresh')" title="Pindai ulang">
              <RefreshCw :size="16"/> Pindai ulang
            </button>
          </div>
        </div>
      </section>

      <section class="card neu-card">
        <h2>Import</h2>
        <div class="import-content">
          <p class="hint" v-if="!library.folder">Pilih folder musik dulu untuk mulai mengimpor.</p>
          <div class="import-row">
            <label class="search-box neu-input" :class="{ disabled: !library.folder }">
              <input v-model="importStore.url" :disabled="!library.folder || importStore.downloading" placeholder="Paste link YouTube (video atau playlist)" />
            </label>
            <button class="neu-button primary" :disabled="!library.folder || importStore.downloading || !importStore.url" @click="startImport">
              <Download :size="16"/> {{ importStore.downloading ? 'Mengimpor...' : 'Import' }}
            </button>
          </div>
          <p v-if="importStore.error" class="error">{{ importStore.error }}</p>
          <p v-if="importStore.lastResult" class="success">{{ importStore.lastResult }}</p>
        </div>
      </section>
    </div>
  </div>
</template>
<style scoped>
.settings-page{container:settings/inline-size;padding:28px var(--page-pad,32px) 60px;min-height:0;overflow-y:auto;box-sizing:border-box}
.settings-inner{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:20px}
.header-row{margin-bottom:-8px}
.back-link{background:transparent;border:0;color:var(--text-secondary);cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:13px;padding:4px 0}
.back-link:hover{color:var(--accent)}
.settings-title{margin:0 0 4px;font-size:28px;outline:none}
.card{padding:24px;border-radius:28px;background:var(--surface-bg);box-shadow:var(--shadow-raised);display:flex;flex-direction:column;gap:16px}
.card h2{margin:0;font-size:16px;color:var(--text-primary)}
.folder-content,.import-content{display:flex;flex-direction:column;gap:12px}
.folder-info{display:flex;flex-direction:column;gap:3px}
.path{font-size:13px;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.folder-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:4px}
.import-row{display:flex;gap:12px}
.search-box{flex:1;display:flex;align-items:center;padding:11px 16px;border-radius:14px;background:var(--surface-bg)}
.neu-input{background:var(--surface-bg);box-shadow:var(--shadow-inset)}
.search-box:focus-within{box-shadow:var(--shadow-inset),0 0 0 2px rgba(255,106,0,.35)}
.search-box input{border:0;outline:0;background:transparent;color:var(--text-primary);width:100%;font:inherit}
.search-box.disabled{opacity:.5}
.hint{font-size:12px;color:var(--text-secondary);margin:0}
.error{color:#ff8c66;font-size:12px;margin:0}
.success{color:#66ff8c;font-size:12px;margin:0}
.neu-button{display:flex;align-items:center;gap:8px;border:0;border-radius:14px;padding:11px 16px;background:var(--surface-bg);box-shadow:var(--shadow-raised-sm);color:var(--text-primary);cursor:pointer;font-size:13px}
.neu-button:hover:not(:disabled){color:var(--accent);transform:translateY(-1px)}
.neu-button:active:not(:disabled){box-shadow:var(--shadow-pressed);transform:none}
.neu-button:disabled{opacity:.4;cursor:not-allowed}
.neu-button.primary{color:var(--accent);font-weight:600}
@container settings (max-width:500px){.import-row,.folder-actions{flex-direction:column}}
</style>
