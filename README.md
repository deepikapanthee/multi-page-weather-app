# SkyCast — Multi-Page Weather App

A responsive, client-side **Multi-Page Weather App** built with React that integrates
single-page routing, asynchronous data fetching from a third-party REST API, and
Local Storage persistence.

![React](https://img.shields.io/badge/React-18-61dafb)
![Vite](https://img.shields.io/badge/Vite-5-646cff)
![React Router](https://img.shields.io/badge/React_Router-6-ca4245)

---

## Features

| # | Requirement | Implementation |
|---|-------------|----------------|
| 1 | Multi-page routing | **React Router v6** with three route views: `/` (dashboard), `/about` (build stack), `/contact` (accessible form) plus a 404 fallback |
| 2 | Global shared navbar | `<Navbar>` with `<NavLink>` — navigation happens client-side with **no full-page browser refreshes** |
| 3 | Default-city fetch on mount | `useEffect` inside the custom `useWeather()` hook fetches Kathmandu as soon as the app mounts |
| 4 | Controlled city dropdown | A controlled `<select>` listing **seven global cities**; changing it re-triggers the async `fetch()` |
| 5 | Third-party REST API | Live data from the **Open-Meteo** forecast API (temperature, humidity, wind, pressure, conditions) |
| 6 | Persistent settings | Temperature unit (**°C ↔ °F**) and theme (**dark ↔ light**) toggles synchronised with `localStorage` |
| 7 | Accessible contact form | `Name`, `Email` and `Message` `<textarea>` inputs, each with an explicitly paired `<label htmlFor>` |

---

## API choice: why Open-Meteo?

The assignment allows any third-party REST API (e.g. OpenWeatherMap or JSONPlaceholder).
This project uses **[Open-Meteo](https://open-meteo.com/)** because:

- It is a **free, keyless** REST API — no API key, no `.env` file and no sign-up is
  required, so the app runs immediately after `npm install && npm run dev`.
- It returns structured JSON with `current` weather metrics and `current_units`, making
  unit-aware rendering trivial.
- It supports the `temperature_unit=fahrenheit` query parameter, so the °C/°F preference
  toggle changes the actual server-side units rather than only re-formatting the display.

Example request used by `src/services/weatherApi.js`:

```
https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240
  &current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl
  &temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto
```

> **Prefer OpenWeatherMap?** Replace the body of `fetchCurrentWeather()` in
> `src/services/weatherApi.js` with an OpenWeatherMap call and add your key as
> `VITE_OPENWEATHER_API_KEY` in a `.env` file (see below).

### Environment variables / API keys

**None required** for the default Open-Meteo setup. If you switch to OpenWeatherMap,
create a `.env` file in the project root:

```bash
VITE_OPENWEATHER_API_KEY=your_key_here
```

and read it via `import.meta.env.VITE_OPENWEATHER_API_KEY`.

---

## Local setup

Prerequisites: **Node.js ≥ 18** and **npm ≥ 9**.

```bash
# 1. Clone the repository
git clone https://github.com/deepikapanthee/multi-page-weather-app.git
cd multi-page-weather-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev        # → http://localhost:5173

# 4. Production build / preview
npm run build      # outputs static files to dist/
npm run preview    # serves the production build locally
```

---

## Project structure

```
src/
├── main.jsx                  # Entry point: Router + SettingsProvider
├── App.jsx                   # Route table and shared layout
├── index.css                 # Design tokens, light/dark themes, responsive CSS
├── components/
│   ├── Navbar.jsx            # Global shared navigation bar
│   └── WeatherCard.jsx       # Current-conditions display card
├── pages/
│   ├── Home.jsx              # "/"  — dashboard, <select>, live weather
│   ├── About.jsx             # "/about" — static build-stack layout
│   └── Contact.jsx           # "/contact" — accessible labelled form
├── hooks/
│   └── useWeather.js         # useEffect-driven async weather loader
├── context/
│   └── SettingsContext.jsx   # Unit + theme state, Local Storage sync
├── services/
│   └── weatherApi.js         # Open-Meteo REST client (fetch)
└── utils/
    ├── cities.js             # City catalogue + default city
    └── weatherCodes.js       # WMO code → label/icon mapping
```

### Why there are no infinite render loops

- Preferences are read **once** with a lazy `useState` initialiser, then written to
  `localStorage` from an effect keyed on the settings object.
- `useWeather()` depends only on primitive values (`latitude`, `longitude`, `unit`),
  so its effect re-runs on real input changes — never on every render.
- Async responses are guarded by an `active` cleanup flag so stale requests cannot
  overwrite newer state.

---

## Routes

| Path | View | Description |
|------|------|-------------|
| `/` | `Home` | Weather dashboard with location controls |
| `/about` | `About` | Static page describing the build stack |
| `/contact` | `Contact` | Accessible Name / Email / Message form |
| `*` | `NotFound` | Friendly 404 fallback |

---

## Submission note

This repository is the **public GitHub repository** linked from the project report for
the Multi-Page Weather App assignment.

📄 **Project report (5–6 pages, APA 7 citations)** — see the [`report/`](report/) folder:

- [`report/Deepika-Panthee-Weather-App-Report.pdf`](report/Deepika-Panthee-Weather-App-Report.pdf)
- [`report/Deepika-Panthee-Weather-App-Report.docx`](report/Deepika-Panthee-Weather-App-Report.docx)

The report includes the cover page, introduction, implementation details, results,
conclusion, screenshots of the source code and application output, and the APA 7
reference list.
