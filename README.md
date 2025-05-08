# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# geo-spin

## **User Stories:**
*User Story 1:* Explore via Interactive Globe
As a user,
 I want to rotate and click on a globe to select a location,
 so that I can view information like current weather, tourist attractions, and interesting facts about that place.

*User Story 2:* Navigate with Sidebar Menu
As a user,
 I want to use the sidebar to filter between Home, Weather, Attractions, and Facts,
 so that I can view only the type of information I’m interested in or see a “No info found” message when unavailable.


*User Story 3:* Search by Location Name
As a user,
 I want to use a search bar to look up a specific location by name,
 so that I can get the same details (weather, attraction, fact) without using the globe.

*User Story 4:* Access External Travel Resources
As a user,
 I want to see links to external travel sites when viewing location info,
 so that I can explore travel options or plan trips more easily.

*User Story 5:* Learn About the App and Its Tech
As a user,
 I want to navigate to an About page and see a footer with GitHub, LinkedIn, and logos of the programming languages used,
 so that I understand who built the app and what technologies were involved.

## **Domain Modeling**
1. Core App Concept Summary
**Goal:** Build a travel globe app that fetches travel-related info using public APIs and displays interactive globe-based features (e.g., weather, destination info, travel ideas).
 **Tech Stack:** React (Bootstrap for UI), external APIs (weather, destinations, etc.), backend (Node.js + Express )

 2. Domain Model: Main Entities
*Useren*
id: String (UUID)
username: String
email: String
preferences: Object (e.g., preferred climate, interests)
favorites: Array of Destination IDs
recentSearches: Array of Search objects


*Destination*
id: String
name: String
country: String
region: String
coordinates: Object (lat, long)
description: String
tags: Array (e.g., beach, mountain, city)
weather: Object (temp, humidity, etc.)
travelTips: String


*Search*
id: String
userId: String 
query: String
date: Date
results: Array of Destination IDs


*Weather*
id: String
locationId: String
temperature: Number
condition: String
forecast: Array (next few days)
retrievedAt: Date


*Activity / Attraction*
id: String
destinationId: String
name: String
type: String (e.g., Museum, Hiking, Market)
description: String
costEstimate: Number

TravelAPI (External Data Reference)
Source: e.g., Travel Briefing, OpenWeather, REST Countries
Data includes: weather, visa requirements, safety, currency, etc.

 3. Entity Relationships
User ↔ Search: One-to-Many
User ↔ Favorites Destinations: Many-to-Many
Search ↔ Destination: Many-to-Many
Destination ↔ Weather: One-to-One
Destination ↔ Activity: One-to-Many

 4. Frontend-to-Backend Connection
*Globe Map UI (Frontend):*
Connects to: Destination (location, name, coordinates)
Displays: real-time Weather, click-to-view Activity list

*Search Bar (Frontend):*
Posts to: /search endpoint
Receives: List of Destination matches

*Navbar Options:*
Weather Checker → /weather/:destinationId
Explore Activities → /activities/:destinationId
My Favorites → /users/:userId/favorites

*API Middleware (Backend):*
\external API calls into backend entities (e.g., format weather or destination info for frontend)

 5. Methods / Functions Overview
*Backend*
getDestinationsByTag(tag)
getDestinationDetails(id)
getWeatherByDestination(id)
getUserFavorites(userId)
addFavorite(userId, destinationId)
searchDestinations(query)
getActivities(destinationId)

*Frontend*
handleSearchInputChange()
handleGlobeClick(destinationId)
fetchWeather(destinationId)
addToFavorites(destinationId)
loadActivities(destinationId)
