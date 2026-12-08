import { contextBridge, ipcRenderer } from 'electron'
import type { IpcRendererEvent } from 'electron'
import { IPC_CHANNELS } from '../shared/ipc-contract'
import type { NavigationState, NetizenWebApi } from '../shared/ipc-contract'

const subscribe = (channel: string, callback: (value: NavigationState) => void): (() => void) => {
  const listener = (_event: IpcRendererEvent, value: NavigationState): void => callback(value)
  ipcRenderer.on(channel, listener)
  return () => ipcRenderer.removeListener(channel, listener)
}

const api: NetizenWebApi = {
  navigate: (url) => ipcRenderer.send(IPC_CHANNELS.navigate, url),
  goBack: () => ipcRenderer.send(IPC_CHANNELS.goBack),
  goForward: () => ipcRenderer.send(IPC_CHANNELS.goForward),
  clearData: () => ipcRenderer.invoke(IPC_CHANNELS.clearData) as Promise<void>,
  onNavigationState: (callback) => subscribe(IPC_CHANNELS.navigationState, callback),
}

contextBridge.exposeInMainWorld('netizenWeb', api)
