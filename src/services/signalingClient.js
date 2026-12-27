export function createSignalingClient(userId, onMessage, onOpen, onClose) {
  const url = new URL(process.env.REACT_APP_API_URL || 'http://localhost:8080', window.location.origin);
  url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
  url.pathname = '/api/signal';
  const ws = new WebSocket(process.env.REACT_APP_SIGNAL_URL || url.href);
  let authenticated = false;
  const timeout = setTimeout(() => ws.close(), 15000);
  ws.onopen = () => ws.send(localStorage.getItem('token') || '');
  ws.onclose = () => {
    clearTimeout(timeout);
    authenticated = false;
    onClose();
  };
  ws.onmessage = ({data}) => {
    let message;
    try { message = JSON.parse(data); } catch { return; }
    if (message.type === 'authenticated') {
      clearTimeout(timeout);
      authenticated = true;
      onOpen();
    } else if (authenticated) onMessage(message);
  };
  return {
    ws,
    get ready() { return authenticated && ws.readyState === WebSocket.OPEN; },
    send(payload) { if (this.ready) ws.send(JSON.stringify(payload)); }
  };
}
export default createSignalingClient;
