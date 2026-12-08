export const IPC_CHANNELS = {
  navigate: 'browser:navigate',
  goBack: 'browser:back',
  goForward: 'browser:forward',
  navigationState: 'browser:navigation-state',
} as const

export interface NavigationState {
  url: string
  canGoBack: boolean
  canGoForward: boolean
}

export interface NetizenWebApi {
  navigate: (url: string) => void
  goBack: () => void
  goForward: () => void
  onNavigationState: (callback: (state: NavigationState) => void) => () => void
}
