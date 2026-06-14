# Mai Responsive 📱💻🖥️

Visualizador responsivo multi-dispositivo simultâneo de alta performance, construído com **Electron**, **React**, **TypeScript** e **Vite**. Projetado para desenvolvedores web testarem a responsividade de sites e aplicativos em tempo real.

---

## ✨ Funcionalidades Principais

*   **Sincronização de Rolagem (Scroll Sync):** Role uma janela e veja todas as outras acompanharem o movimento proporcionalmente em tempo real.
*   **Múltiplos Dispositivos Simultâneos:** Teste layouts em resoluções Desktop Full HD, Notebooks, Tablets (iPad) e Mobile (iPhone 15 Pro, iPhone SE, Samsung Galaxy S24) lado a lado.
*   **Dispositivos Customizados:** Adicione resoluções e User-Agents personalizados para testar qualquer cenário específico.
*   **Captura de Tela Combinada (Stitched Screenshots):** Tire capturas de tela sincronizadas de todos os dispositivos ativos e exporte-as em uma única imagem unificada de alta resolução.
*   **Aparência Moderna:** Interface premium inspirada no macOS, com efeitos de blur (glassmorphism), transições suaves e tema escuro.

---

## 🛠️ Tecnologias Utilizadas

*   **Core:** [Electron](https://www.electronjs.org/) (Processo principal e de renderização nativo)
*   **Frontend:** [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
*   **Build Tool & Dev Server:** [Vite](https://vite.dev/)
*   **Styles:** CSS Modules (Vanilla CSS)

---

## 🚀 Como Começar

### Pré-requisitos
Certifique-se de ter o **Node.js** instalado em sua máquina.

### Instalação
Clone o repositório e instale as dependências:
```bash
npm install
```

### Desenvolvimento
Inicie o servidor de desenvolvimento para rodar o app localmente:
```bash
npm run dev
```

### Build & Empacotamento
Para compilar e gerar os binários executáveis:

*   **Compilar o projeto:**
    ```bash
    npm run build
    ```
*   **Gerar instalador para macOS (.dmg / .zip):**
    ```bash
    npm run build:mac
    ```
*   **Gerar instalador para Windows (.exe):**
    ```bash
    npm run build:win
    ```
*   **Gerar instaladores para todas as plataformas suportadas:**
    ```bash
    npm run dist
    ```
*   **Empacotar sem criar instalador (Diretório unpacked):**
    ```bash
    npm run pack
    ```

---

## 📁 Estrutura de Pastas

```text
src/
├── App/                # Componente principal do App e estilos globais
├── Resources/          # Assets, presets de dispositivos e textos estáticos
├── ui/
│   └── Components/     # Componentes de interface (Toolbar, DeviceFrame, AddDeviceModal)
├── types/              # Definições de tipos TypeScript
├── main.tsx            # Ponto de entrada do React
└── index.css           # Estilos base globais
```

---

## ✍️ Autor

Desenvolvido por **[Felipemaifredo](https://github.com/Felipemaifredo)**.

Licenciado sob a licença **MIT**.
