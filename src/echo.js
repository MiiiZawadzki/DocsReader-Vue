import Echo from 'laravel-echo'
import Pusher from 'pusher-js'
import axios from 'axios'

window.Pusher = Pusher

let echoInstance = null

export function createEcho() {
  if (echoInstance) {
    return echoInstance
  }

  const scheme = import.meta.env.VITE_REVERB_SCHEME || 'http'

  echoInstance = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST,
    wsPort: Number(import.meta.env.VITE_REVERB_PORT) || 8080,
    wssPort: Number(import.meta.env.VITE_REVERB_PORT) || 443,
    forceTLS: scheme === 'https',
    enabledTransports: ['ws', 'wss'],
    // Sanctum cookie auth: hit /broadcasting/auth on the API host with credentials.
    // axios already carries the XSRF-TOKEN header thanks to withXSRFToken.
    authorizer: (channel) => ({
      authorize: (socketId, callback) => {
        axios
          .post('/api/broadcasting/auth', {
            socket_id: socketId,
            channel_name: channel.name,
          })
          .then((response) => callback(null, response.data))
          .catch((error) => callback(error))
      },
    }),
  })

  return echoInstance
}

export function echo() {
  return echoInstance
}

export function destroyEcho() {
  if (echoInstance) {
    echoInstance.disconnect()
    echoInstance = null
  }
}
