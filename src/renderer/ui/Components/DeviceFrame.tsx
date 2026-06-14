//Libs
import { useRef, useEffect } from "react"

//Imports
import styles from "./DeviceFrame.module.css"

//Types
import type { Device } from "../../types"

//Consts

//Funcs

//Main
export const DeviceFrame = ({
  device,
  url,
  zoom,
  preloadPath,
  webviewRef,
  onNavigate,
  onScroll,
  onRemove
}: {
  device: Device
  url: string
  zoom: number
  preloadPath: string | null
  webviewRef: (el: HTMLWebViewElement | null) => void
  onNavigate: (url: string) => void
  onScroll: (pctX: number, pctY: number) => void
  onRemove: () => void
}) => {
  const localRef = useRef<HTMLWebViewElement | null>(null)

  useEffect(() => {
    const webview = localRef.current
    if (!webview) {
      return
    }

    function handleNavigate(e: any) {
      if (e.url && e.url !== "about:blank") {
        onNavigate(e.url)
      }
    }

    function handleIpcMessage(e: any) {
      if (e.channel === "scroll-sync") {
        const { pctX, pctY } = e.args[0]
        onScroll(pctX, pctY)
      }
    }

    webview.addEventListener("did-navigate", handleNavigate)
    webview.addEventListener("did-navigate-in-page", handleNavigate)
    webview.addEventListener("ipc-message", handleIpcMessage)

    return () => {
      webview.removeEventListener("did-navigate", handleNavigate)
      webview.removeEventListener("did-navigate-in-page", handleNavigate)
      webview.removeEventListener("ipc-message", handleIpcMessage)
    }
  }, [onNavigate, onScroll])

  const scale = zoom / 100
  const widthScaled = device.width * scale
  const heightScaled = device.height * scale
  const containerWidth = Math.max(180, widthScaled)

  function handleRefresh() {
    if (localRef.current) {
      localRef.current.reload()
    }
  }

  return (
    <div
      className={styles.frameWrapper}
      style={{
        width: containerWidth
      }}
    >
      <div className={styles.header}>
        <div className={styles.info}>
          <span className={styles.name} title={device.name}>
            {device.name}
          </span>
          <span className={styles.dimensions}>
            {device.width} × {device.height}
          </span>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={handleRefresh}
            title="Atualizar dispositivo"
          >
            <svg
              className={styles.icon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17"
              />
            </svg>
          </button>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.removeButton}`}
            onClick={onRemove}
            title="Remover dispositivo"
          >
            <svg
              className={styles.icon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={styles.scaledWrapper}
        style={{
          width: widthScaled,
          height: heightScaled,
          overflow: "hidden",
          margin: "0 auto"
        }}
      >
        <div
          className={styles.webviewContainer}
          style={{
            width: device.width,
            height: device.height,
            transform: `scale(${scale})`,
            transformOrigin: "top left"
          }}
        >
          {url ? (
            <webview
              ref={(el) => {
                localRef.current = el
                webviewRef(el)
              }}
              src={url}
              useragent={device.userAgent}
              preload={preloadPath || undefined}
              className={styles.webview}
              allowpopups={true}
              webpreferences="contextIsolation=true, nodeIntegration=false"
            />
          ) : (
            <div className={styles.placeholder}>
              <span>Aguardando URL...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
