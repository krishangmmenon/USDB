
# URL Shortener + Discord Bot

This project combines **two separate apps** and makes them work together:

1. A **URL Shortener backend**  
2. A **Discord Bot** that automatically creates short links when someone sends a URL in a server.

The whole idea is simple:  
You send a URL in Discord → the bot sends it to the backend → you get a short ID back instantly.

---

## 📌 What this project does

- Detects URLs in Discord messages  
- Sends them to the backend using an API  
- Stores them in MongoDB  
- Returns a short ID  
- Lets anyone click your short link and get redirected  
- Shows analytics (how many times a short link was clicked)

This project basically turns your Discord server into a mini Bitly.

---

## 🧱 Project Structure

```
my-project/
│
├── discord-bot/
│   ├── index.js
│   ├── commands.js
│   ├── package.json
│   └── node_modules/
│
└── url-shortener/
    ├── index.js
    ├── routes/
    ├── controllers/
    ├── model/
    ├── views/
    ├── package.json
    └── node_modules/
```

The **Discord bot** and the **URL shortener** are two separate Node.js apps inside one repo.

---

## 🔗 How the two systems talk to each other

The backend exposes one special API route:

```
POST /api/shorten
```

The Discord bot calls this API whenever someone sends a URL.

The backend returns:

```json
{ "shortId": "abc123" }
```

The bot replies in Discord with:

```
Short ID: abc123
```

Then users can open:

```
http://localhost:4000/abc123
```

and get redirected to the original long URL.

---

## 📦 URL Shortener Backend (How it works)

- Built using **Express.js**
- Uses **MongoDB + Mongoose** to store URLs
- Generates IDs with **shortid**
- Contains normal web routes
- Provides an API for the Discord bot

---

## 🤖 Discord Bot (How it works)

- Built using **discord.js**
- Listens to messages in a server  
- Detects URLs  
- Sends the URL to backend  
- Replies with shortened ID  

Example:

User types:
```
https://google.com
```

Bot replies:
```
Generating a short URL for: https://google.com  
Short ID: abc123
```

---

## ▶️ How to run the project

### 1. Start the URL Shortener

```
cd url-shortener
npm install
node index.js
```

### 2. Start the Discord Bot

```
cd discord-bot
npm install
node index.js
```

---

## 🌐 API Route

The bot uses:

```
POST http://localhost:4000/api/shorten
```

Body:

```json
{ "url": "https://example.com" }
```

Response:

```json
{ "shortId": "abc123" }
```

---

## ✨ Why this project is cool

- Combines two totally different systems  
- Demonstrates backend + bot integration  
- Shows how APIs help apps talk  
- Clean separation between website and machine endpoints  

---

## 🧠 Final Summary

This repo contains a URL shortener backend and a Discord bot that automatically converts URLs sent in Discord into short IDs using the backend API.
