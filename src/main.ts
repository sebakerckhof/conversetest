import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.ts'

import converse from 'converse.js';

converse.initialize({
   theme: 'nordic',
   dark_theme: 'dracula',
   auto_away: 300,
   loglevel: 'debug',
   show_background: true,
   message_archiving: 'always',
   muc_show_logs_before_join: true,
   notify_all_room_messages: ['discuss@conference.conversejs.org'],
   fetch_url_headers: true,
   whitelisted_plugins: ['converse-debug'],
   bosh_service_url: 'https://conversejs.org/http-bind/', // Please use this connection manager only for testing purposes
   show_controlbox_by_default: true,
   // view_mode: 'overlayed',
   // websocket_url: 'wss://conversejs.org/xmpp-websocket',
   // websocket_url: 'ws://chat.example.org:5380/xmpp-websocket',
   // connection_options: { worker: '/dist/shared-connection-worker.js' }
});

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
