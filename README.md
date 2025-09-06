# URL Shortener Microservice

This is a simple backend project that shortens long URLs.  
It can create short links, redirect to them, and show stats about clicks.

## How to run

1. Go to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a file `.env` in backend folder with this content:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/urlshort
   PORT=4000
   ```

4. Start MongoDB service on your system.

5. Run the server:
   ```bash
   node server.js
   ```

You should see:
```
DB connected
Running on port 4000
```

## API Endpoints

### Create short url
POST http://localhost:4000/shorturls  
Body (JSON):
```json
{
  "url": "https://example.com",
  "validity": 5,
  "shortcode": "test123"
}
```

### Redirect
GET http://localhost:4000/test123  
(It will open https://example.com if not expired)

### Get stats
GET http://localhost:4000/shorturls/test123

Response example:
```json
{
  "original": "https://example.com",
  "createdAt": "2025-09-06T11:30:00.000Z",
  "expiry": "2025-09-06T12:00:00.000Z",
  "totalClicks": 1,
  "clicks": [
    {
      "time": "2025-09-06T11:40:00.000Z",
      "ref": "direct",
      "ip": "::1"
    }
  ]
}
```

## Logs
All requests are written in a file called `logs.txt`.
