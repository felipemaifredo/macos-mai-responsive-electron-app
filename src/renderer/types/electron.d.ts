export {}

declare global {
  interface Window {
    api: {
      getWebviewPreloadPath: () => Promise<string>
      saveScreenshot: (dataUrl: string) => Promise<{ success: boolean; filePath?: string }>
    }
  }
}
