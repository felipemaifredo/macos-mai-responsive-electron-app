import { app, BrowserWindow, ipcMain, dialog } from "electron"
import * as path from "path"
import * as fs from "fs"

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    title: "Mai Responsive",
    webPreferences: {
      preload: path.join(__dirname, "../preload/preload.js"),
      webviewTag: true,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  mainWindow.setMenuBarVisibility(false)

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"))
  }
}

app.whenReady().then(() => {
  createWindow()

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit()
})

ipcMain.handle("get-webview-preload-path", () => {
  return path.join(__dirname, "../preload/webview-preload.js")
})

ipcMain.handle("save-screenshot", async (_event, dataUrl: string) => {
  const base64Data = dataUrl.replace(/^data:image\/png;base64,/, "")
  
  const { filePath } = await dialog.showSaveDialog({
    title: "Salvar Screenshot",
    defaultPath: `screenshot-${Date.now()}.png`,
    filters: [{ name: "Images", extensions: ["png"] }]
  })

  if (filePath) {
    fs.writeFileSync(filePath, base64Data, "base64")
    return { success: true, filePath }
  }
  return { success: false }
})
