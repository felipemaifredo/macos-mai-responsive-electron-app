import React from "react"

declare global {
  interface HTMLWebViewElement extends HTMLElement {
    send(channel: string, ...args: any[]): void
    reload(): void
    capturePage(): Promise<{ toDataURL(): string }>
  }

  namespace JSX {
    interface IntrinsicElements {
      webview: React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLWebViewElement> & {
          src?: string
          preload?: string
          useragent?: string
          webpreferences?: string
          allowpopups?: boolean
        },
        HTMLWebViewElement
      >
    }
  }
}
