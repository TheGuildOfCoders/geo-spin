# 🌍 GeoSpin — Interactive Travel Explorer

**Explore. Discover. Go beyond.**

React · Vite · Three.js · Leaflet · Express · REST APIs

GeoSpin combines interactive 3D geography with destination search, weather forecasts, maps, attractions and travel facts. It demonstrates responsive UI development, asynchronous data loading and server-side API integration.

## Features

- Interactive globe with reverse geocoding and destination links
- Shared destination routes for weather, maps, attractions and facts
- Current model-based weather and five-day forecast with Celsius/Fahrenheit controls
- Responsive navy and teal interface with keyboard focus and reduced-motion styling
- Saved destinations stored locally in the browser; no account required
- Lazy-loaded routes, globe and maps
- Server-side provider credentials, bounded caches and request timeouts

## Architecture

React client → Express API → Geoapify and Open-Meteo. Wikipedia supplies travel facts and attractions; OpenStreetMap provides map tiles.

[Backend repository](https://github.com/TheGuildOfCoders/geo-spin-server)

## Local setup

Use Node.js 20+ and npm. Check out the modernization branch in both repositories before testing.

1. Configure the backend using its .env.example and start it on port 3001.
2. In the frontend, run:

```bash
npm ci
npm run dev
```

Vite proxies /api to localhost:3001. For deployment set VITE_API_BASE_URL to the backend origin, configure backend CLIENT_ORIGINS, and enable SPA route fallback on the frontend host.

```bash
npm run build
npm test
```

## Review notes

The modernization requires live API credentials and browser testing. Authentication, automated integration tests and Pexels image proxy are future enhancements. Rotate previously exposed provider credentials; never commit environment files.

Built by The Guild of Coders.

Weather data provided by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0). No weather API key is required for non-commercial use.
