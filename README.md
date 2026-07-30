# Basit Konsol Sohbet Uygulaması

Node.js `net` modülü ile yazılmış, WebSocket'siz saf TCP soket tabanlı bir sohbet uygulaması.

## Çalıştırma

1. Sunucuyu başlat (bir terminalde):
   ```
   node server.js
   ```

2. İstemciyi başlat (her kullanıcı için ayrı bir terminalde):
   ```
   node client.js
   ```

3. İlk mesajınız kullanıcı adınız olarak alınır. Sonrasında yazdığınız her şey diğer bağlı kullanıcılara anlık iletilir.

4. Çıkmak için `/quit` yazın.

## Nasıl çalışır?

- `server.js`: Gelen bağlantıları dinler, her istemciyi bir listede tutar, gelen mesajları diğer tüm bağlı istemcilere yayınlar (broadcast).
- `client.js`: Sunucuya bağlanır, klavyeden okuduğunu sunucuya yollar, sunucudan geleni ekrana basar.

## Geliştirme fikirleri

- Özel mesaj (`/msg kullanıcı mesaj`)
- Oda/kanal sistemi
- Mesaj geçmişini dosyaya kaydetme
- Renkli terminal çıktısı (chalk paketi ile)
