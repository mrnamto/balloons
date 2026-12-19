const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 4096 });

app.use(express.static('public'));
app.get('/healthz', (_req, res) => res.send('ok'));

const TOPICS = new Set(['hello', 'aim', 'fire', 'hover']);

io.on('connection', (socket) => {
  let room = null;
  socket.on('join', (code) => {
    code = String(code);
    if (!/^\d{4}$/.test(code)) return;
    if (room) socket.leave(room);
    room = 'r' + code;
    socket.join(room);
    socket.emit('joined');
  });
  // chuyển tin trong cùng phòng, không gửi lại cho người gửi
  socket.on('msg', (m) => {
    if (!room || !m || !TOPICS.has(m.t)) return;
    const out = socket.to(room);
    (m.t === 'aim' ? out.volatile : out).emit('msg', { t: m.t, d: m.d });
  });
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log('Chạy tại http://localhost:' + port));
