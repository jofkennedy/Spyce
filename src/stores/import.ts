import { defineStore } from "pinia";
import { invoke } from "@tauri-apps/api/core";

export const useImportStore = defineStore("import", {
  state: () => ({
    downloading: false,
    url: "",
    error: "",
    lastResult: "",
  }),
  actions: {
    async startImport(folder: string, refreshCb: () => Promise<void>) {
      if (!this.url || !folder || this.downloading) return;
      this.downloading = true;
      this.error = "";
      this.lastResult = "";
      try {
        const res = await invoke<string>("download_youtube", { url: this.url, folder });
        this.lastResult = res;
        this.url = "";
        await refreshCb();
      } catch (e) {
        this.error = e instanceof Error ? e.message : String(e);
      } finally {
        this.downloading = false;
      }
    }
  }
});
