
# 🌍 GeoSpin

> Explore the world through an interactive globe.  
> Discover weather, attractions, travel facts, and resources — all in one immersive experience.

---

## ✨ Project Overview

**GeoSpin** is a full-stack travel exploration application that allows users to interact with a 3D globe, search destinations, and retrieve real-time travel data.

Users can:

- Rotate and click an interactive globe 🌎
- Search for destinations by name 🔎
- View current weather conditions ☀️
- Explore attractions and activities 🎟️
- Read interesting facts about locations 📚
- Access external travel resources ✈️
- Save favorite destinations ❤️

GeoSpin combines engaging UI design with structured domain modeling and API integration to create a dynamic travel experience.

---

# 🧑‍💻 User Stories

### 🌎 Interactive Globe Exploration
As a user,  
I want to rotate and click on a globe to select a location,  
so that I can view weather, attractions, and interesting facts.

### 🗂 Sidebar Navigation
As a user,  
I want to filter between Home, Weather, Attractions, and Facts,  
so that I can focus on the type of information I want.

### 🔎 Search by Location
As a user,  
I want to search for a destination by name,  
so that I can retrieve the same information without using the globe.

### 🔗 External Travel Resources
As a user,  
I want links to travel resources,  
so I can plan trips more easily.

### 👨‍💻 About Page
As a user,  
I want to see information about the developer and technologies used,  
so I understand who built the app and how.

---

# 🏗 Architecture Overview

## 🖥 Frontend
- React
- Bootstrap (UI styling)
- Interactive Globe Component
- Sidebar Navigation
- Search Component
- Dynamic Weather & Attractions Rendering

## ⚙ Backend
- Node.js
- Express.js
- RESTful API Endpoints
- Middleware for external API formatting

## 🌐 External APIs
- Weather APIs (e.g., OpenWeather)
- Travel & Destination APIs
- Country Data APIs

---

# 📊 Domain Modeling

## 🧍 User
- id
- username
- email
- preferences
- favorites
- recentSearches

## 🌍 Destination
- id
- name
- country
- region
- coordinates (lat, long)
- description
- tags
- weather
- travelTips

## 🔎 Search
- id
- userId
- query
- date
- results

## 🌦 Weather
- id
- locationId
- temperature
- condition
- forecast
- retrievedAt

## 🎟 Activity / Attraction
- id
- destinationId
- name
- type
- description
- costEstimate

---

# 🔗 Entity Relationships

- User → Search (One-to-Many)
- User ↔ Favorites (Many-to-Many)
- Search ↔ Destination (Many-to-Many)
- Destination → Weather (One-to-One)
- Destination → Activities (One-to-Many)

---

# 🔄 Application Flow

### 🌎 Globe Interaction
User clicks globe →  
Frontend fetches destination →  
Backend retrieves weather + activities →  
UI updates dynamically.

### 🔎 Search Flow
User enters location →  
POST `/search` →  
Backend returns matching destinations →  
Frontend displays results.

### 📌 Navigation Endpoints

- `/weather/:destinationId`
- `/activities/:destinationId`
- `/users/:userId/favorites`
- `/search`

---

# 🧠 Core Backend Methods

- getDestinationsByTag(tag)
- getDestinationDetails(id)
- getWeatherByDestination(id)
- getUserFavorites(userId)
- addFavorite(userId, destinationId)
- searchDestinations(query)
- getActivities(destinationId)

---

# 🎯 Key Features

- Interactive globe-based exploration
- Real-time weather integration
- Dynamic attraction loading
- External travel resources
- Search functionality
- Favorites system
- Modular backend API structure
- Clean React component architecture

---

# 🚀 Future Enhancements

- Authentication system
- Saved itineraries
- User preference filtering
- Caching weather responses
- Mobile responsiveness improvements
- Map layer toggle (satellite / terrain)

---

# 🛠 Tech Stack Summary

| Layer      | Technology |
|------------|------------|
| Frontend   | React + Bootstrap |
| Backend    | Node.js + Express |
| APIs       | Weather + Travel APIs |
| Architecture | RESTful Services |
| Modeling   | Structured Domain Entities |

---

# 🎨 Design Philosophy

GeoSpin was designed to:

- Be intuitive and immersive  
- Prioritize clean UI separation  
- Maintain scalable backend structure  
- Follow clear domain modeling principles  
- Separate frontend and backend responsibilities  

---

# 👨‍💻 Author

Jason Timm  

---

## 🌟 GeoSpin

Explore. Discover. Spin the world.
