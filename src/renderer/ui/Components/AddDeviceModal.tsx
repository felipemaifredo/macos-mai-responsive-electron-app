//Libs
import React, { useState } from "react"

//Imports
import styles from "./AddDeviceModal.module.css"

//Types
import type { Device } from "../../types"

//Consts

//Funcs

//Main
export const AddDeviceModal = ({
  isOpen,
  onClose,
  devices,
  onRestoreDevice,
  onAddCustomDevice
}: {
  isOpen: boolean
  onClose: () => void
  devices: Device[]
  onRestoreDevice: (id: string) => void
  onAddCustomDevice: (device: Omit<Device, "id" | "visible">) => void
}) => {
  const [name, setName] = useState("")
  const [width, setWidth] = useState(375)
  const [height, setHeight] = useState(812)
  const [type, setType] = useState<"mobile" | "tablet" | "desktop">("mobile")
  const [userAgent, setUserAgent] = useState("")

  if (!isOpen) {
    return null
  }

  const inactiveDevices = devices.filter(function(d) { return !d.visible })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      return
    }

    onAddCustomDevice({
      name: name.trim(),
      width: Number(width) || 375,
      height: Number(height) || 812,
      type,
      userAgent: userAgent.trim() || undefined
    })

    // Reset fields
    setName("")
    setWidth(375)
    setHeight(812)
    setType("mobile")
    setUserAgent("")
    onClose()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={function(e) { e.stopPropagation() }}>
        <div className={styles.header}>
          <h2 className={styles.title}>Adicionar Dispositivo</h2>
          <button type="button" className={styles.closeButton} onClick={onClose}>
            &times;
          </button>
        </div>

        <div className={styles.content}>
          {inactiveDevices.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Presets Disponíveis</h3>
              <div className={styles.presetsGrid}>
                {inactiveDevices.map(function(device) {
                  return (
                    <button
                      key={device.id}
                      type="button"
                      className={styles.presetCard}
                      onClick={function() {
                        onRestoreDevice(device.id)
                        onClose()
                      }}
                    >
                      <span className={styles.presetName}>{device.name}</span>
                      <span className={styles.presetSize}>
                        {device.width} × {device.height}
                      </span>
                      <span className={styles.presetType}>{device.type}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Novo Dispositivo Personalizado</h3>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Nome</label>
                <input
                  type="text"
                  required
                  placeholder="ex: My Custom Phone"
                  value={name}
                  onChange={function(e) { setName(e.target.value) }}
                  className={styles.input}
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Largura (px)</label>
                  <input
                    type="number"
                    min="100"
                    max="4000"
                    required
                    value={width}
                    onChange={function(e) { setWidth(Number(e.target.value)) }}
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Altura (px)</label>
                  <input
                    type="number"
                    min="100"
                    max="4000"
                    required
                    value={height}
                    onChange={function(e) { setHeight(Number(e.target.value)) }}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Tipo</label>
                <select
                  value={type}
                  onChange={function(e) {
                    setType(e.target.value as "mobile" | "tablet" | "desktop")
                  }}
                  className={styles.select}
                >
                  <option value="mobile">Celular (Mobile)</option>
                  <option value="tablet">Tablet</option>
                  <option value="desktop">Computador (Desktop)</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>User Agent (Opcional)</label>
                <textarea
                  placeholder="Deixe em branco para usar o padrão"
                  value={userAgent}
                  onChange={function(e) { setUserAgent(e.target.value) }}
                  className={styles.textarea}
                  rows={2}
                />
              </div>

              <div className={styles.footer}>
                <button
                  type="button"
                  onClick={onClose}
                  className={styles.cancelButton}
                >
                  Cancelar
                </button>
                <button type="submit" className={styles.submitButton}>
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
