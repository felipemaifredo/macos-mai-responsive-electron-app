import { contextBridge, ipcRenderer } from "electron"

contextBridge.exposeInMainWorld("api", {
  getWebviewPreloadPath: function() {
    return ipcRenderer.invoke("get-webview-preload-path")
  },
  saveScreenshot: function(dataUrl: string) {
    return ipcRenderer.invoke("save-screenshot", dataUrl)
  }
})
