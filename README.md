# 10 Squats App

A simple web application to help you stay active by reminding you to do squats at regular intervals.

## Features

- ⏱️ **Configurable Timer** - Set custom intervals (default: 45 minutes)
- 🔔 **Alarm Notifications** - Browser notifications + sound alerts
- ✅ **Squat Tracking** - Log completed squat sessions
- 📊 **History View** - See all your squat sessions with timestamps
- ⚙️ **Settings** - Customize interval time, squat count, sound, and notifications
- 🎨 **Clean UI** - Minimal design using Tailwind CSS (no gradients)

## Tech Stack

- **Frontend:** Vue 3 + TypeScript + Vite + Tailwind CSS
- **Backend:** Bun + REST API
- **Database:** PostgreSQL
- **Runtime:** Bun

## Prerequisites

- [Bun](https://bun.sh) installed
- PostgreSQL running locally
- Database configured in `.env` file

## Setup

1. **Install dependencies:**
   ```bash
   # Backend
   cd backend
   bun install

   # Frontend
   cd ../frontend
   bun install
   ```

2. **Setup database:**
   ```bash
   cd backend
   bun run setup-db.ts
   ```

3. **Start the application:**

   **Backend** (in one terminal):
   ```bash
   cd backend
   bun run dev
   ```

   **Frontend** (in another terminal):
   ```bash
   cd frontend
   bun run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:5173](http://localhost:5173)

## Environment Variables

The `.env` file should contain:

```env
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=squats
```

## Usage

1. Click "Start Timer" to begin the countdown
2. When the timer reaches 0, you'll see/hear an alarm
3. Do your squats!
4. Click "I finished X squats" to log your session
5. View your history in the table below
6. Adjust settings as needed

## API Endpoints

- `GET /api/settings` - Get user settings
- `PUT /api/settings` - Update settings
- `GET /api/logs` - Get all squat logs
- `POST /api/logs` - Create new log entry

## Notes

- Timer only runs when browser tab is open
- Logs are stored permanently in PostgreSQL
- Browser notification permission required for notifications
- Add custom `alarm.mp3` in `frontend/public/` for custom alarm sound (fallback beep sound included)

## Project Structure

```
10squats/
├── backend/
│   ├── src/
│   │   ├── index.ts       # Main server
│   │   └── db.ts          # Database connection
│   ├── schema.sql         # Database schema
│   └── setup-db.ts        # Database setup script
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Timer.vue      # Timer component
│   │   │   ├── Settings.vue   # Settings component
│   │   │   └── SquatLog.vue   # Log table component
│   │   ├── composables/
│   │   │   └── useTimer.ts    # Timer logic
│   │   ├── api.ts             # API client
│   │   └── App.vue            # Main app
│   └── public/
└── .env                   # Database configuration
```

## License

MIT
