const net = require('net');
const readline = require('readline');

const PORT = 3000;

// Her bağlı istemciyi { socket, username } olarak tutuyoruz
const clients = [];

const server = net.createServer((socket) => {
  const client = { socket, username: null };
  clients.push(client);

  socket.write('Kullanıcı adınızı girin: ');

  const rl = readline.createInterface({ input: socket });

  rl.on('line', (line) => {
    const text = line.trim();
    if (!text) return;

    // İlk mesaj = kullanıcı adı
    if (!client.username) {
      client.username = text;
      broadcast(`>> ${client.username} sohbete katıldı.`, client);
      socket.write(`Hoş geldin ${client.username}! Yazmaya başlayabilirsin.\n`);
      return;
    }

    // /quit komutu
    if (text === '/quit') {
      socket.end();
      return;
    }

    broadcast(`${client.username}: ${text}`, client);
  });

  socket.on('close', () => {
    const idx = clients.indexOf(client);
    if (idx !== -1) clients.splice(idx, 1);
    if (client.username) {
      broadcast(`>> ${client.username} ayrıldı.`, client);
    }
  });

  socket.on('error', () => {});
});

// Mesajı gönderen hariç herkese yolla
function broadcast(message, sender) {
  console.log(message);
  for (const c of clients) {
    if (c !== sender && c.username) {
      c.socket.write(message + '\n');
    }
  }
}

server.listen(PORT, () => {
  console.log(`Sohbet sunucusu ${PORT} portunda çalışıyor...`);
  console.log(`Bağlanmak için: node client.js`);
});
