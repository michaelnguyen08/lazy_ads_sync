import { windowEndpoint, wrap } from 'comlink'

console.log('Parent window:', window.parent)
export const api = wrap<typeof import('server-scripts')>(windowEndpoint(window.parent, window))
