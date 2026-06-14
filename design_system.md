# Design System - Mai Responsive

## Visual Style: Modern Glassmorphism
A premium, dark-mode-first aesthetic with frosted glass panels, vibrant accents, and smooth transitions.

### Color Palette
- **Background Main**: `#0b0c10` (Deep obsidian black)
- **Background Workspace**: `#12131a` (Dark charcoal grey)
- **Frosted Glass Panel**: `rgba(26, 27, 38, 0.65)` with backdrop filter `blur(12px)`
- **Accent Primary**: `#7c3aed` (Vibrant purple / indigo)
- **Accent Light**: `#a78bfa` (Soft violet)
- **Success / Positive**: `#10b981` (Emerald green)
- **Danger / Warning**: `#ef4444` (Coral red)
- **Text Primary**: `#f3f4f6` (Off-white)
- **Text Secondary**: `#9ca3af` (Slate grey)
- **Border Glass**: `rgba(255, 255, 255, 0.08)`
- **Border Focus**: `rgba(124, 58, 237, 0.5)`

### Typography
- **Primary Font**: "Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
- **Weights**: Regular (400), Medium (500), SemiBold (600), Bold (700)

### Layout & Spacing
- **Top Control Bar**: Height `64px`, sticky, frosted glass background, controls for URL input, refresh, zoom, screenshots, and active devices.
- **Main Workspace**: Scrollable horizontally, space-between flex layout, spacing `24px` between device frames.
- **Device Frame**: Frosted glass header showing device name and dimensions, containing the actual webview. Include scale/zoom support.

### CSS Modules Guidelines
- All styling must be written in CSS modules (e.g., `[ComponentName].module.css`).
- Class names should use camelCase (e.g., `.controlBar`, `.urlInput`).
- Avoid global styles except for body background and scrollbars.
- Use CSS variables defined in a global `:root` or `theme` for colors and typography to maintain consistency.
