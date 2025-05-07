# Software Requirements

**Figma**
Used for designing and displaying wireframe desgin

**Frontend Technologies:**
**React.js**
The core framework for building the user interface.
Handles component-based architecture, state management, and dynamic rendering.

**JavaScript (ES6+)**
The main scripting language for logic, API calls, and user interactions.
Includes modern features like arrow functions, promises, and async/await.

**HTML**
The basic structure of your web pages, including semantic elements for accessibility.

**CSS (Styled Components)**
For styling the app, including responsive layouts, colors, and typography.

You might use Tailwind for quick utility-based styling or CSS modules for component-level styles.

**Three.js or react-globe.gl**
To render the interactive 3D globe.
Provides WebGL support for realistic globe interactions.


**Backend Technologies:**
**Node.js**
If you need a backend server to handle API requests or data processing.
Can also serve as your API endpoint for proxying requests.

**Express.js**
A lightweight Node.js framework for building REST APIs if you want more control over your server logic.

**APIs and Data Sources:**
**External APIs**
- OpenWeatherMap for weather data
- Geoapify or Foursquare for nearby attractions
- REST Countries or Wikipedia for interesting facts

**Development Tools:**
*Git/GitHub*
For version control and collaboration (even if solo, for public portfolio purposes).

*VS Code*
For writing and testing your code.

*Axios or Fetch API*
For making API requests to external services.


## Vision

1. Minimum Length: 3-5 sentences
2. What is the vision of this product?
3. What pain point does this project solve?
4. Why should we care about your product?

**Answer**
*GeoSpin* aims to make exploring the world intuitive and engaging. By combining a 3D interactive globe with real-time data, it provides a centralized hub for location-based information, including weather, attractions, and cultural facts. This project solves the common pain point of scattered travel data, offering a unified platform for curious users, travelers, and geography enthusiasts. It’s a visually rich, immersive way to learn about the world, showcasing both front-end creativity and full-stack data handling.

**Scope (In/Out)**
**IN**- *What will your product do*
Users can explore a 3D globe and select locations for real-time weather, tourist attractions, and interesting facts.

Users can search for specific places using a search bar to retrieve the same data without using the globe.

The app will have a sidebar for filtering information by category *(Weather, Attractions, Facts)*.

Links to external travel resources will be available for each location.

The app will include a clean, professional UI with navigation, including Home and About pages, plus a footer with developer info.

**OUT** - *What will your product not do:*
The app will not provide turn-by-turn navigation or live maps.

It will not include a mobile app version (at least in the initial phase).

**Minimum Viable Product (MVP)**
- Interactive 3D globe with clickable locations
- Real-time weather data for selected places
- Sidebar for filtering data
- Search bar for direct lookups
- Basic UI with navigation, including Home and About pages

**Stretch Goals:**
- Personalized user profiles with favorite locations
- User-generated reviews or location notes
- Themed globe modes (e.g., historical, cultural)
- Integration with social media for location sharing
- Dark mode or customizable globe skins

**Functional Requirements:**
- Users can click on globe locations to see data
- Users can search for specific places by name
- Sidebar navigation for filtering data types
- Links to external travel resources are provided
- The app pulls live data from external APIs for weather and attractions

**Data Flow for GeoSpin (Happy Path)**
User Launches the App

The user visits the GeoSpin app, which loads the 3D globe and initial UI components.

*Static assets (HTML, CSS, JS)* are served from the frontend.

User Interacts with the Globe

The user clicks on a location on the globe.

The app captures the selected coordinates or country name.

*An API request is made to external services for:*
- Current weather data (e.g., OpenWeatherMap)
- Nearby attractions (e.g., TripAdvisor or Geoapify)
- Interesting facts (e.g., REST Countries or Wikipedia)

Data Processing and UI Update
- The app receives JSON responses from the APIs.
- Data is parsed and displayed in the appropriate UI components (sidebar, modal, or main display area).
- If a data type is unavailable, the app displays a “No info found” message.

User Searches for a Location
- If the user types a location in the search bar, the app triggers another API call.

Results are displayed similarly to globe interactions.

User Navigates the Sidebar
- The user can switch between Weather, Attractions, and Facts.
- The app filters the available data without making new API calls if the data is already loaded.

User Leaves or Closes the App
- The user can exit the app, leaving no active connections, ensuring efficient resource management.

**Non-Functional Requirements for GeoSpin**
1. Usability
Usability refers to how easy and intuitive the app is for users to navigate and interact with. For GeoSpin, this means designing a clean, responsive interface that works well on both desktops and mobile devices. Users should be able to rotate the globe, click on locations, and filter data quickly without confusion. This will be achieved through consistent design patterns, clear button labeling, and real-time feedback when interacting with the globe or sidebar. Usability testing will be conducted to identify any friction points and improve the user experience.

2. Performance
Performance refers to how quickly and efficiently the app responds to user actions. For GeoSpin, this means minimizing the time it takes for the globe to load, reducing lag when rotating the globe, and ensuring fast API responses for weather, attractions, and facts. This will be managed by optimizing image sizes, using efficient API request methods, and leveraging browser caching where possible. Fast load times and smooth interactions are critical to keeping users engaged and satisfied.

**Figma**
https://www.figma.com/board/soVCIcm1ANiH5bFY57jpJW/Globe-project?node-id=0-1&t=2PjUzbdU5u5d92l0-1 

