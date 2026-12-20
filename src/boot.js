import('./main.jsx').catch(error => {
  console.error('Ders Pusulası başlatılamadı:', error);
  const root = document.getElementById('root');
  if (!root) return;
  const message = document.createElement('main');
  message.className = 'startup-error';
  const card = document.createElement('div');
  const title = document.createElement('h1');
  title.textContent = 'Uygulama başlatılamadı';
  const description = document.createElement('p');
  description.textContent = 'Açılış dosyası yüklenemedi. Aşağıdaki hata bilgisini paylaş:';
  const detail = document.createElement('code');
  detail.textContent = error?.message || String(error);
  card.append(title, description, detail);
  message.append(card);
  root.replaceChildren(message);
});
