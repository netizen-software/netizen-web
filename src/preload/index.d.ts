import type { NetizenWebApi } from '../shared/ipc-contract'

declare global {
  interface Window {
    netizenWeb: NetizenWebApi
  }
}

export {}
