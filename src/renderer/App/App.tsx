//Libs
import { useState, useEffect, useRef } from "react"

//Imports
import styles from "./App.module.css"
import { Toolbar } from "../ui/Components/Toolbar"
import { DeviceFrame } from "../ui/Components/DeviceFrame"
import { AddDeviceModal } from "../ui/Components/AddDeviceModal"
import { getDefaultDevices } from "../Resourses/Texts/presets"

//Types
import type { Device } from "../types"

//Consts

//Funcs
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise(function(resolve, reject) {
    const img = new Image()
    img.onload = function() {
      resolve(img)
    }
    img.onerror = function(err) {
      reject(err)
    }
    img.src = src
  })
}

//Main
export const App = () => {
  const [devices, setDevices] = useState<Device[]>(function() {
    const saved = localStorage.getItem("mai-responsive-devices")
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        console.error("Erro ao carregar dispositivos do localStorage", e)
      }
    }
    return getDefaultDevices()
  })
  const [url, setUrl] = useState("https://github.com")
  const [zoom, setZoom] = useState(50)
  const [preloadPath, setPreloadPath] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isCapturing, setIsCapturing] = useState(false)

  useEffect(function() {
    localStorage.setItem("mai-responsive-devices", JSON.stringify(devices))
  }, [devices])

  const webviewRefs = useRef<{ [id: string]: HTMLWebViewElement | null }>({})

  useEffect(function() {
    if (window.api && window.api.getWebviewPreloadPath) {
      window.api.getWebviewPreloadPath().then(function(path) {
        setPreloadPath(path)
      })
    }
  }, [])

  function handleDeviceScroll(senderId: string, pctX: number, pctY: number) {
    Object.entries(webviewRefs.current).forEach(function([id, el]) {
      if (id !== senderId && el) {
        el.send("scroll-to", { pctX, pctY })
      }
    })
  }

  function handleDeviceNavigate(newUrl: string) {
    if (newUrl !== url) {
      setUrl(newUrl)
    }
  }

  function handleToggleDevice(id: string) {
    setDevices(function(prev) {
      return prev.map(function(d) {
        return d.id === id ? { ...d, visible: !d.visible } : d
      })
    })
  }

  function handleRestoreDevice(id: string) {
    setDevices(function(prev) {
      return prev.map(function(d) {
        return d.id === id ? { ...d, visible: true } : d
      })
    })
  }

  function handleRemoveDevice(id: string) {
    setDevices(function(prev) {
      return prev.map(function(d) {
        return d.id === id ? { ...d, visible: false } : d
      })
    })
  }

  function handleRefreshAll() {
    Object.values(webviewRefs.current).forEach(function(el) {
      if (el) {
        el.reload()
      }
    })
  }

  function handleAddCustomDevice(custom: Omit<Device, "id" | "visible">) {
    const newDevice: Device = {
      ...custom,
      id: "custom-" + Date.now(),
      visible: true
    }
    setDevices(function(prev) {
      return [...prev, newDevice]
    })
  }

  async function handleCaptureScreenshot() {
    const activeDevices = devices.filter(function(d) {
      return d.visible
    })
    if (activeDevices.length === 0) {
      alert("Nenhum dispositivo ativo para capturar!")
      return
    }

    setIsCapturing(true)

    try {
      const capturePromises = activeDevices.map(async function(device) {
        const webview = webviewRefs.current[device.id]
        if (!webview) {
          return null
        }
        try {
          const nativeImg = await webview.capturePage()
          const dataUrl = nativeImg.toDataURL()
          return { device, dataUrl }
        } catch (err) {
          console.error("Erro ao capturar dispositivo " + device.name, err)
          return null
        }
      })

      const captures = (await Promise.all(capturePromises)).filter(Boolean) as {
        device: Device
        dataUrl: string
      }[]

      if (captures.length === 0) {
        alert("Falha ao capturar imagens dos dispositivos.")
        setIsCapturing(false)
        return
      }

      const loadedImages = await Promise.all(
        captures.map(async function(cap) {
          const img = await loadImage(cap.dataUrl)
          return { device: cap.device, img }
        })
      )

      const gap = 30
      const headerHeight = 60
      const padding = 40

      let totalWidth = padding * 2
      let maxDeviceHeight = 0

      loadedImages.forEach(function({ device }, index) {
        totalWidth += device.width
        if (index < loadedImages.length - 1) {
          totalWidth += gap
        }
        if (device.height > maxDeviceHeight) {
          maxDeviceHeight = device.height
        }
      })

      const canvas = document.createElement("canvas")
      canvas.width = totalWidth
      canvas.height = maxDeviceHeight + headerHeight + padding * 2

      const ctx = canvas.getContext("2d")
      if (!ctx) {
        throw new Error("Não foi possível criar o contexto 2D do Canvas")
      }

      ctx.fillStyle = "#12131a"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      let currentX = padding
      const startY = padding + headerHeight

      loadedImages.forEach(function({ device, img }) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.03)"
        ctx.fillRect(currentX - 5, padding - 5, device.width + 10, maxDeviceHeight + headerHeight + 10)
        
        ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
        ctx.lineWidth = 1
        ctx.strokeRect(currentX - 5, padding - 5, device.width + 10, maxDeviceHeight + headerHeight + 10)

        ctx.fillStyle = "#a78bfa"
        ctx.font = "bold 20px Outfit, Inter, sans-serif"
        ctx.fillText(device.name, currentX, padding + 24)

        ctx.fillStyle = "#9ca3af"
        ctx.font = "14px monospace"
        ctx.fillText(`${device.width}x${device.height} (${device.type})`, currentX, padding + 48)

        ctx.drawImage(img, currentX, startY, device.width, device.height)

        ctx.strokeStyle = "rgba(255, 255, 255, 0.05)"
        ctx.strokeRect(currentX, startY, device.width, device.height)

        currentX += device.width + gap
      })

      const stitchedDataUrl = canvas.toDataURL("image/png")

      if (window.api && window.api.saveScreenshot) {
        const res = await window.api.saveScreenshot(stitchedDataUrl)
        if (res.success) {
          alert(`Screenshot salvo com sucesso em:\n${res.filePath}`)
        }
      } else {
        const link = document.createElement("a")
        link.download = `screenshot-sync-${Date.now()}.png`
        link.href = stitchedDataUrl
        link.click()
      }
    } catch (err) {
      console.error(err)
      alert("Ocorreu um erro ao gerar a screenshot.")
    } finally {
      setIsCapturing(false)
    }
  }

  const activeDevices = devices.filter(function(d) {
    return d.visible
  })

  return (
    <div className={styles.appContainer}>
      <Toolbar
        url={url}
        setUrl={setUrl}
        onRefresh={handleRefreshAll}
        zoom={zoom}
        setZoom={setZoom}
        devices={devices}
        onToggleDevice={handleToggleDevice}
        onAddDeviceClick={function() {
          setIsModalOpen(true)
        }}
        onCaptureScreenshot={handleCaptureScreenshot}
        isCapturing={isCapturing}
      />

      <div className={styles.workspace}>
        {activeDevices.length > 0 ? (
          <div className={styles.devicesList}>
            {activeDevices.map(function(device) {
              return (
                <DeviceFrame
                  key={device.id}
                  device={device}
                  url={url}
                  zoom={zoom}
                  preloadPath={preloadPath}
                  webviewRef={function(el) {
                    webviewRefs.current[device.id] = el
                  }}
                  onNavigate={handleDeviceNavigate}
                  onScroll={function(pctX, pctY) {
                    handleDeviceScroll(device.id, pctX, pctY)
                  }}
                  onRemove={function() {
                    handleRemoveDevice(device.id)
                  }}
                />
              )
            })}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <svg
              className={styles.emptyIcon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <p className={styles.emptyText}>Nenhum dispositivo ativo</p>
            <button
              type="button"
              className={styles.emptyButton}
              onClick={function() {
                setIsModalOpen(true)
              }}
            >
              Adicionar Dispositivo
            </button>
          </div>
        )}
      </div>

      <AddDeviceModal
        isOpen={isModalOpen}
        onClose={function() {
          setIsModalOpen(false)
        }}
        devices={devices}
        onRestoreDevice={handleRestoreDevice}
        onAddCustomDevice={handleAddCustomDevice}
      />
    </div>
  )
}
