import { createIcons, icons } from 'lucide'
import './renderer.css'

const addressForm = document.querySelector<HTMLFormElement>('#address-form')
const addressInput = document.querySelector<HTMLInputElement>('#address-input')
const backButton = document.querySelector<HTMLButtonElement>('#back-button')
const forwardButton = document.querySelector<HTMLButtonElement>('#forward-button')

if (addressForm === null || addressInput === null || backButton === null || forwardButton === null) {
  throw new Error('Browser controls could not be initialized')
}

addressForm.addEventListener('submit', (event) => {
  event.preventDefault()
  window.netizenWeb.navigate(addressInput.value)
})

backButton.addEventListener('click', () => window.netizenWeb.goBack())
forwardButton.addEventListener('click', () => window.netizenWeb.goForward())

window.netizenWeb.onNavigationState((state) => {
  if (document.activeElement !== addressInput) addressInput.value = state.url
  backButton.disabled = !state.canGoBack
  forwardButton.disabled = !state.canGoForward
})

createIcons({ icons })
