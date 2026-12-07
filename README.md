# 🌤️ WTWR (What To Wear?)

A responsive full-stack React application that recommends clothing based on the current weather. WTWR pulls live weather data for your location, classifies the day as hot, warm, or cold, and displays a curated list of clothing items suited to those conditions. Users can create an account, log in, manage their own profile and clothing items, and like items they enjoy.

The front end talks to a custom Express/MongoDB API, available here: **[WTWR API](https://github.com/trustakaat/se_project_express)**.

## ✨ Features

- 🌡️ **Live weather data**: fetches current conditions from the OpenWeatherMap API based on geographic coordinates
- 🔥❄️ **Smart categorization**: classifies the day as hot, warm, or cold based on temperature, and filters the clothing list accordingly
- 🌓 **Day/night weather icons**: calculates whether it's currently daytime using sunrise/sunset data, and displays the matching icon for the current condition
- 🔐 **User authentication**: sign up and log in through modal forms. A JSON Web Token (JWT) is stored in local storage and sent with API requests, so users stay logged in between visits
- 🛡️ **Protected routes**: the `/profile` page is only available to logged-in users
- 👤 **Profile page**: shows the user's name and avatar, plus a sidebar with options to edit profile data or log out
- ✏️ **Edit profile**: update your name and avatar through a modal form (saved to the back end with a `PATCH /users/me` request)
- ❤️ **Likes**: logged-in users can like and unlike clothing cards. The like button is hidden for logged-out visitors
- 🚪 **Log out**: clears the token from local storage, resets the logged-in state and user data, and returns the user to the home page
- 👕 **Add new garments**: a modal form lets users add clothing items with a name, image URL, and weather type
- 🔍 **Item preview**: clicking any clothing card opens a larger preview showing the item's name and associated weather type
- 📱 **Responsive card grid**: a flexbox-based layout that adapts cleanly across screen sizes

## 🛠️ Built With

**Front end**

- ⚛️ React (functional components, Hooks, Context API)
- 🧭 React Router v6 (nested routes, protected routes)
- ⚡ Vite
- 🎨 CSS (BEM naming methodology)
- 📏 ESLint (flat config)
- ☁️ OpenWeatherMap API

**Back end** (separate repository)

- 🟢 Node.js + Express
- 🍃 MongoDB + Mongoose
- 🔑 JWT-based authentication

## 🚀 Getting Started

### ✅ Prerequisites

- Node.js installed on your machine
- A free API key from [OpenWeatherMap](https://openweathermap.org/api)
- The back end running locally (see below)

### 🖥️ Back end setup

This app needs the WTWR API to handle users, authentication, clothing items, and likes.

1. Clone and set up the API from [se_project_express](https://github.com/trustakaat/se_project_express)
2. Follow the instructions in that repository's README to start the server
3. Keep it running while you use the front end

### 📦 Front end installation

1. Clone the repository
   ```bash
   git clone https://github.com/trustakaat/se_project_react.git
   ```
2. Navigate into the project folder and install dependencies
   ```bash
   cd se_project_react
   npm install
   ```
3. Add your OpenWeatherMap API key to `src/utils/constants.js`
4. Make sure the API base URL in the front end points to your running back end
5. Start the development server
   ```bash
   npm run dev
   ```
6. Open the local URL shown in your terminal

## 📁 Project Structure

```
src/
├── assets/         # icons, images, fonts
├── blocks/         # CSS files (BEM-based)
├── components/     # React components (Header, Main, Footer, Profile, SideBar,
│                   # ClothesSection, ItemCard, ItemModal, WeatherCard,
│                   # ModalWithForm, RegisterModal, LoginModal,
│                   # EditProfileModal, ProtectedRoute)
├── contexts/       # CurrentUserContext (logged-in user data)
├── utils/          # constants, API helpers, and auth helpers (auth.js)
├── App.jsx
└── main.jsx
```

## 🔮 Future Improvements

- 🔑 Move the API key to an environment variable for safer key handling
- 🌍 Deploy the front end and back end and add the live demo link

## 👤 Author

**James Clark**

- GitHub: [@trustakaat](https://github.com/trustakaat)
- LinkedIn: [jamesclarkdev](https://www.linkedin.com/in/jamesclarkdev)
