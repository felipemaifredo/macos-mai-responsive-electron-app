import { ipcRenderer } from "electron"

let isProgrammaticScroll = false
let scrollTimeout: NodeJS.Timeout | null = null

window.addEventListener("scroll", function() {
  if (isProgrammaticScroll) {
    return
  }
  
  const scrollX = window.scrollX
  const scrollY = window.scrollY
  const maxScrollX = document.documentElement.scrollWidth - window.innerWidth
  const maxScrollY = document.documentElement.scrollHeight - window.innerHeight
  
  const pctX = maxScrollX > 0 ? scrollX / maxScrollX : 0
  const pctY = maxScrollY > 0 ? scrollY / maxScrollY : 0
  
  ipcRenderer.sendToHost("scroll-sync", { pctX, pctY })
})

ipcRenderer.on("scroll-to", function(_event, data) {
  const { pctX, pctY } = data
  const maxScrollX = document.documentElement.scrollWidth - window.innerWidth
  const maxScrollY = document.documentElement.scrollHeight - window.innerHeight
  
  isProgrammaticScroll = true
  
  window.scrollTo({
    left: pctX * maxScrollX,
    top: pctY * maxScrollY,
    behavior: "auto"
  })
  
  if (scrollTimeout) {
    clearTimeout(scrollTimeout)
  }
  
  scrollTimeout = setTimeout(function() {
    isProgrammaticScroll = false
  }, 100)
})
