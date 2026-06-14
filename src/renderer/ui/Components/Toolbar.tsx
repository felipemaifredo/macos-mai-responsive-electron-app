//Libs
import React, { useState } from "react"

//Imports
import styles from "./Toolbar.module.css"

//Types
import type { Device } from "../../types"

//Consts

//Funcs

//Main
export const Toolbar = ({
  url,
  setUrl,
  onRefresh,
  zoom,
  setZoom,
  devices,
  onToggleDevice,
  onAddDeviceClick,
  onCaptureScreenshot,
  isCapturing
}: {
  url: string
  setUrl: (url: string) => void
  onRefresh: () => void
  zoom: number
  setZoom: (zoom: number) => void
  devices: Device[]
  onToggleDevice: (id: string) => void
  onAddDeviceClick: () => void
  onCaptureScreenshot: () => void
  isCapturing: boolean
}) => {
  const [inputUrl, setInputUrl] = useState(url)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    let formattedUrl = inputUrl.trim()
    if (formattedUrl && !/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = "https://" + formattedUrl
    }
    setUrl(formattedUrl)
    setInputUrl(formattedUrl)
  }

  function handleZoomChange(e: React.ChangeEvent<HTMLInputElement>) {
    setZoom(Number(e.target.value))
  }

  return (
    <div className={styles.toolbar}>
      <div className={styles.topRow}>
        <div className={styles.logo}>
          <span className={styles.logoText}>Mai</span>
          <span className={styles.logoAccent}>Responsive</span>
        </div>

        <form onSubmit={handleSubmit} className={styles.urlForm}>
          <input
            type="text"
            className={styles.urlInput}
            placeholder="Digite a URL (ex: google.com)"
            value={inputUrl}
            onChange={function(e) { setInputUrl(e.target.value) }}
          />
          <button type="submit" className={styles.urlButton}>
            Ir
          </button>
        </form>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.actionButton}
            onClick={onRefresh}
            title="Atualizar todas as páginas"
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

          <div className={styles.zoomContainer}>
            <span className={styles.zoomText}>Zoom: {zoom}%</span>
            <input
              type="range"
              min="20"
              max="150"
              step="5"
              value={zoom}
              onChange={handleZoomChange}
              className={styles.zoomSlider}
            />
          </div>

          <button
            type="button"
            className={`${styles.actionButton} ${styles.screenshotButton}`}
            onClick={onCaptureScreenshot}
            disabled={isCapturing}
            title="Capturar screenshot de todos os dispositivos"
          >
            {isCapturing ? (
              <span className={styles.spinner}></span>
            ) : (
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
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            )}
            <span>Screenshot</span>
          </button>

          <button
            type="button"
            className={`${styles.actionButton} ${styles.addButton}`}
            onClick={onAddDeviceClick}
            title="Adicionar novo dispositivo"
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
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Dispositivo</span>
          </button>
        </div>
      </div>

      <div className={styles.deviceToggles}>
        <span className={styles.togglesLabel}>Dispositivos ativos:</span>
        <div className={styles.togglesList}>
          {devices.map(function(device) {
            return (
              <button
                key={device.id}
                type="button"
                className={`${styles.toggleChip} ${
                  device.visible ? styles.chipActive : ""
                }`}
                onClick={function() { onToggleDevice(device.id) }}
              >
                <span className={styles.chipName}>{device.name}</span>
                <span className={styles.chipSize}>
                  {device.width}x{device.height}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
