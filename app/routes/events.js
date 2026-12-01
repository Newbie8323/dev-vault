/**
 * Quản lý Server-Sent Events (SSE) để live-reload client khi file thay đổi
 */
function createEventsManager() {
  let sseClients = [];

  function notifyClients(event, data) {
    const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    sseClients.forEach(client => {
      try {
        client.write(payload);
      } catch (err) {
        console.warn(`[SSE] Không thể gửi sự kiện tới client: ${err.message}`);
      }
    });
  }

  function handleEvents(req, res) {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });
    res.write('data: {"connected":true}\n\n');
    sseClients.push(res);
    req.on('close', () => {
      sseClients = sseClients.filter(c => c !== res);
    });
  }

  return { notifyClients, handleEvents };
}

module.exports = { createEventsManager };
