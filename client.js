const net = require('net');
const readline = require('readline');

const PORT = 3000;
const HOST = '127.0.0.1';

const socket = net.createConnection(PORT, HOST, () => {
  console.log('Sunucuya bağlanıldı. Çıkmak için /quit yazın.\n');
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Sunucudan gelen mesajları ekrana yaz
socket.on('data', (data) => {
  process.stdout.write(data.toString());
});

// Kullanıcının yazdığını sunucuya gönder
rl.on('line', (line) => {
  socket.write(line + '\n');
});

socket.on('close', () => {
  console.log('\nBağlantı kapandı.');
  process.exit(0);
});

socket.on('error', (err) => {
  console.error('Bağlantı hatası:', err.message);
  process.exit(1);
});
