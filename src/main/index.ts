import { app, BrowserView, BrowserWindow, ipcMain, Menu, nativeTheme } from 'electron'
import { join } from 'node:path'
import { IPC_CHANNELS } from '../shared/ipc-contract'
import type { NavigationState } from '../shared/ipc-contract'

let mainWindow: BrowserWindow | undefined
let browserView: BrowserView | undefined

const TOOLBAR_HEIGHT = 52

const DARK_SCROLLBAR_CSS = `
  :root {
    color-scheme: dark;
  }

  ::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }

  ::-webkit-scrollbar-track,
  ::-webkit-scrollbar-corner {
    background: #202124;
  }

  ::-webkit-scrollbar-thumb {
    min-height: 36px;
    background: #5f6368;
    border: 3px solid #202124;
    border-radius: 6px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #85878b;
  }
`

const normalizeUrl = (value: string): string => {
  const trimmed = value.trim()
  if (trimmed === '') return 'https://start.duckduckgo.com/'

  try {
    return new URL(trimmed).toString()
  } catch {
    if (/^(localhost|[^./]+(?:\.[^./]+)+)(\/.*)?$/i.test(trimmed)) {
      return `https://${trimmed}`
    }
    return `https://duckduckgo.com/?q=${encodeURIComponent(trimmed)}`
  }
}

const sendNavigationState = (): void => {
  if (mainWindow === undefined || browserView === undefined) return

  const state: NavigationState = {
    url: browserView.webContents.getURL(),
    canGoBack: browserView.webContents.navigationHistory.canGoBack(),
    canGoForward: browserView.webContents.navigationHistory.canGoForward(),
  }
  mainWindow.webContents.send(IPC_CHANNELS.navigationState, state)
}

const resizeBrowserView = (): void => {
  if (mainWindow === undefined || browserView === undefined) return

  const [width, height] = mainWindow.getContentSize()
  browserView.setBounds({ x: 0, y: TOOLBAR_HEIGHT, width, height: Math.max(0, height - TOOLBAR_HEIGHT) })
}

const createWindow = (): void => {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 720,
    minWidth: 480,
    minHeight: 320,
    backgroundColor: '#181818',
    title: 'Netizen Web',
    webPreferences: {
      preload: join(__dirname, '../preload/index.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })

  browserView = new BrowserView({
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })

  mainWindow.addBrowserView(browserView)
  resizeBrowserView()

  mainWindow.on('resize', resizeBrowserView)
  mainWindow.on('closed', () => {
    browserView = undefined
    mainWindow = undefined
  })

  void mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  void browserView.webContents.loadURL(normalizeUrl(''))

  browserView.webContents.on('did-navigate', sendNavigationState)
  browserView.webContents.on('did-navigate-in-page', sendNavigationState)
  browserView.webContents.on('did-stop-loading', sendNavigationState)
  browserView.webContents.on('did-finish-load', () => {
    void browserView?.webContents.insertCSS(DARK_SCROLLBAR_CSS)
  })

  ipcMain.on(IPC_CHANNELS.navigate, (_event, url: string) => {
    if (browserView !== undefined) void browserView.webContents.loadURL(normalizeUrl(url))
  })
  ipcMain.on(IPC_CHANNELS.goBack, () => {
    if (browserView?.webContents.navigationHistory.canGoBack()) {
      browserView.webContents.navigationHistory.goBack()
      queueMicrotask(sendNavigationState)
    }
  })
  ipcMain.on(IPC_CHANNELS.goForward, () => {
    if (browserView?.webContents.navigationHistory.canGoForward()) {
      browserView.webContents.navigationHistory.goForward()
      queueMicrotask(sendNavigationState)
    }
  })
}

app.whenReady().then(() => {
  ipcMain.handle(IPC_CHANNELS.clearData, async () => {
    if (browserView === undefined) return

    await browserView.webContents.session.clearData({
      dataTypes: ['cache', 'cookies', 'indexedDB', 'localStorage', 'serviceWorkers', 'fileSystems', 'webSQL'],
    })
    browserView.webContents.navigationHistory.clear()
    await browserView.webContents.loadURL(normalizeUrl(''))
    sendNavigationState()
  })

  nativeTheme.themeSource = 'dark'
  Menu.setApplicationMenu(null)
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  app.quit()
})
