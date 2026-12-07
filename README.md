# NOVA MEBEL — сайт мебельной компании

Cloudflare Pages + Pages Functions + KV. Один файл `index.html`, без сборки.

## Публикация (один раз)
1. **GitHub**: создайте репозиторий `nova-mebel`, загрузите содержимое этой папки (Add file → Upload files; перетащите `index.html`, `_headers`, `robots.txt`, `README.md` и папку `functions`).
2. **Cloudflare → Workers & Pages → Create → Pages → Connect to Git** → выберите репозиторий. Framework: None. Build command: пусто. Output directory: `/` (или `.`). Deploy.
3. **База (KV)**: Workers & Pages → KV → Create namespace, имя `nova-mebel`.
4. В проекте Pages: **Settings → Bindings → Add → KV namespace**: Variable name = `NOVA`, namespace = `nova-mebel`.
5. **Settings → Variables and Secrets** (Production): `ADMIN_PASSWORD` = ваш длинный пароль (тип Secret). Для Telegram добавьте `BOT_TOKEN` и `CHAT_ID`.
6. **Deployments → Retry deployment** (чтобы настройки применились).

## Telegram
Создайте бота у @BotFather → получите токен. Напишите боту любое сообщение, затем откройте `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и найдите `chat.id`. Это `CHAT_ID`. Токен хранится только в секретах Cloudflare.

## Домен
Pages → Custom domains → Set up a domain. HTTPS включается автоматически.

## Админка
Нажмите на значок © внизу сайта → введите пароль → появится кнопка «Админ».
Вкладки: Главная, Проекты, Каталог, Команда, Отзывы, Акции, Заявки, Контакты и адрес, Настройки.
- Фото: в карточке проекта/мастера выберите файл (сжимается автоматически).
- Каждый текст пишется на RU и ТҶ. Пустое ТҶ показывает русский.
- Обязательно нажмите «Сохранить изменения» внизу.
- Резервная копия: Настройки → «Скачать резервную копию».
- Смена пароля: измените `ADMIN_PASSWORD` в Cloudflare и сделайте Retry deployment.

Лимиты бесплатного KV: 1000 записей в сутки, 100 000 чтений — для сайта этого достаточно.
