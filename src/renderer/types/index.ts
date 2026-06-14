export type Device = {
  id: string
  name: string
  width: number
  height: number
  userAgent?: string
  type: "mobile" | "tablet" | "desktop"
  visible: boolean
}

export type WebviewScrollEvent = {
  pctX: number
  pctY: number
}
