import type { Device } from "../../types"

export function getDefaultDevices(): Device[] {
  return [
    {
      id: "desktop-full-hd",
      name: "Desktop Full HD",
      width: 1920,
      height: 1080,
      type: "desktop",
      visible: true
    },
    {
      id: "notebook",
      name: "Notebook",
      width: 1366,
      height: 768,
      type: "desktop",
      visible: true
    },
    {
      id: "tablet-ipad",
      name: "Tablet (iPad)",
      width: 768,
      height: 1024,
      userAgent: "Mozilla/5.0 (iPad; CPU OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",
      type: "tablet",
      visible: true
    },
    {
      id: "iphone-15-pro",
      name: "iPhone 15 Pro",
      width: 393,
      height: 852,
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
      type: "mobile",
      visible: true
    },
    {
      id: "iphone-se",
      name: "iPhone SE",
      width: 375,
      height: 667,
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",
      type: "mobile",
      visible: true
    },
    {
      id: "samsung-galaxy-s24",
      name: "Samsung Galaxy S24",
      width: 360,
      height: 780,
      userAgent: "Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
      type: "mobile",
      visible: true
    }
  ]
}
