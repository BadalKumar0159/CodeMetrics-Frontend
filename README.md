# CodeMetrics Frontend

<p align="center">

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-FF6384?style=for-the-badge)

</p>

CodeMetrics is a full-stack Codeforces analytics platform built with React and Vite. It helps competitive programmers analyze their all-time problem-solving stats, compare progress with friends on custom leaderboards, follow upcoming contests, and practice through an integrated CP31 sheet in one place.

---

## Live Links

- **Live App:** https://codemetrics-frontend.vercel.app/
- **Backend API:** https://codemetrics-backend.onrender.com/
- **Backend Repository:** https://github.com/BadalKumar0159/CodeMetrics-Backend
- **Feedback Form:** https://forms.gle/XeRYbJ743vzyWU9f7

---

## Key Highlights

- **Interactive Analytics Dashboard:** Visualizes all-time Codeforces stats alongside a 30-day activity chart, rating breakdowns, tag distributions, and submission habits using Recharts.
- **Custom Friend Leaderboards:** Ranks tracked Codeforces handles across multiple time windows (24h to 30d) with multi-metric sorting and direct in-app profile views.
- **Integrated CP31 Sheet:** Provides curated 800–1600 rated ladders for structured practice with live Codeforces solve-status syncing and saved local preferences.
- **Fast, Cached API Integration:** Connects to a Node.js, Express, MongoDB, and Redis-cached backend to keep profile and submission lookups responsive.
- **Clean UX & Auth Flow:** JWT-based login/registration with handle linking, one-click logout, responsive dark UI, and unified toast notifications via Sonner.

---

## Screenshots

### Dashboard
<!-- Drag Dashboard screenshot here -->
<img width="2004" height="1491" alt="Screenshot 2026-12-29 193140" src="https://github.com/user-attachments/assets/9ca550e9-8470-40b2-84d3-fe3beda5c74b" />

### User Analytics
<!-- Drag User Analytics screenshot here -->
<img width="2268" height="1554" alt="Screenshot 2026-12-29 192149" src="https://github.com/user-attachments/assets/01f9a840-2da5-4c2c-b2f9-4e1b4c1945cd" />

### Friend Leaderboard
<!-- Drag Leaderboard screenshot here -->
<img width="2225" height="1539" alt="Screenshot 2026-12-29 191214" src="https://github.com/user-attachments/assets/e3e5bc26-72c0-4ee7-9568-d35868439dde" />

### Integrated CP31 Sheet
<!-- Drag CP31 Sheet screenshot here -->
<img width="1977" height="1453" alt="Screenshot 2026-12-29 192228" src="https://github.com/user-attachments/assets/091c7958-4711-4c78-b477-c469bc3dd427" />

---

## Features

### User Analytics
- **Profile Overview:** Displays current rating, max rating, rank, registration date, active days, and unique problems solved.
- **Overview Tab:** 30-day submission activity line chart, verdict distribution, and top programming languages.
- **Problems Tab:** Stacked bar chart of solved vs. unsolved problems by rating, plus top solved problem tags.
- **Statistics Tab:** Time-of-day and day-of-week activity charts, acceptance rate, average attempts per problem, 6-month solved trend, attempts distribution, and max rating progression.
- **Submissions Tab:** Recent submission history (latest 50) with problem ratings, verdicts, languages, and direct Codeforces links.

### Custom Leaderboard & Competitor Management
- Add or remove valid Codeforces handles with live validation.
- Filter leaderboard activity by last 24 hours, 3 days, 7 days, 14 days, or 30 days.
- Sort competitors by accepted submissions, unique problems solved, active days, or rating.
- Click any handle to open their full analytics profile inside the app.

### Integrated CP31 Sheet & Contest Tracker
- **Integrated CP31 Sheet:** Curated 800–1600 rated ladders for structured practice, featuring All, Solved, and Unsolved filters alongside automatic solve-status syncing and completion progress.
- **Upcoming Contests:** View scheduled Codeforces contests with countdown timers, local start times, durations, pagination, and direct registration links.

### Authentication & Navigation
- Login and signup with Codeforces handle linking and JWT session persistence.
- Shared header for quick access to My Profile, Dashboard, and Logout.
- Shared footer with quick Codeforces links and an integrated feedback form.

---

## Tech Stack

| Technology | Role |
|------------|------|
| React 19 | UI framework |
| Vite | Build tool and dev server |
| Tailwind CSS v4 | Styling |
| React Router DOM | Client-side routing |
| Axios | HTTP requests |
| Recharts | Charts and data visualization |
| Sonner | Toast notifications |
| Lucide React | Icons |

---

## Project Structure

```text
CodeMetrics-Frontend
├── public/
├── src/
│   ├── assets/
│   │   ├── cp31.js
│   │   └── problems.json
│   ├── components/
│   │   ├── CP31Filter.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Logo.jsx
│   │   ├── UpcomingContest.jsx
│   │   └── UsernameAdder.jsx
│   ├── pages/
│   │   ├── AuthPage.jsx
│   │   ├── CP31.jsx
│   │   ├── CPResources.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Leaderboard.jsx
│   │   ├── UsernameManagement.jsx
│   │   └── UserProfile.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── README.md
├── vercel.json
└── vite.config.js
```

---

## Local Setup

1. Clone the repository:

```bash
git clone [https://github.com/BadalKumar0159/CodeMetrics-Frontend.git](https://github.com/BadalKumar0159/CodeMetrics-Frontend.git)
cd CodeMetrics-Frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```env
VITE_BACKEND_LINK=[https://codemetrics-backend.onrender.com](https://codemetrics-backend.onrender.com)
```

4. Start the development server:

```bash
npm run dev
```

5. Build and preview for production:

```bash
npm run build
npm run preview
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_BACKEND_LINK` | Base URL of the CodeMetrics backend API |

---

If you found this project useful, feel free to star the repository.
