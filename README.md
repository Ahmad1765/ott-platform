# 🎬 StreamFlix: The Future of Entertainment

> A modern, responsive Over-The-Top (OTT) streaming platform frontend built with React and Vite.

[![React](https://img.shields.io/badge/React-19.2-blue?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0-purple?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.1-red?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

## 📖 Project Overview

StreamFlix is a high-performance, responsive streaming platform frontend designed to deliver a premium user experience akin to industry-leading services like Netflix. It features an intuitive interface, dynamic movie catalog rendering, and lightning-fast search capabilities.

**Key Value Proposition:** Demonstrates modern React best practices, component-driven architecture, and seamless client-side routing.

## ✨ Features

- **Dynamic Hero Banner:** Prominent display of featured content with detailed metadata.
- **Categorized Content Rows:** Horizontal scrolling rows for "Trending Now", "Action & Adventure", "Comedies", and "Sci-Fi & Fantasy".
- **Instant Search:** Real-time search functionality filtering across the entire content library.
- **Dedicated Categories:** Separate views for "Movies" and "TV Shows".
- **Responsive Layout:** Carefully crafted CSS to ensure an optimal viewing experience across mobile, tablet, and desktop devices.
- **Blazing Fast Performance:** Powered by Vite and React 19 for instantaneous load times and smooth transitions.

## 📸 Screenshots

*(Recommended: Add screenshots of your application here)*
- *Desktop Home Page*
- *Search Results View*
- *Mobile Responsive View*

## 💻 Tech Stack

| Technology | Role |
| :--- | :--- |
| **[React 19](https://react.dev/)** | Core UI Library |
| **[Vite 8](https://vitejs.dev/)** | Next Generation Frontend Tooling / Bundler |
| **[React Router DOM](https://reactrouter.com/)** | Client-Side Routing |
| **[Lucide React](https://lucide.dev/)** | Beautiful, Consistent Iconography |
| **CSS3** | Vanilla CSS Styling & Animations |
| **ESLint** | Code Quality and Linting |

## 📐 Architecture Overview

The application follows a modular, component-based architecture:

- **`App.jsx`**: The root component managing the global state (`searchQuery`, `appMovies`) and routing logic.
- **`components/`**: Reusable UI elements (`Navbar`, `Hero`, `Row`, `Search`, `Card`).
- **`data.js`**: A centralized mock data store acting as a pseudo-database for movies, shows, and categories.
- **Routing Flow**: The `Navbar` contains the search input. If a query exists, `SearchResults` is rendered globally; otherwise, the `Routes` component handles navigation between `/`, `/movies`, and `/tvshows`.

## 🚀 Installation & Local Development

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/your-username/ott-platform.git
cd ott-platform
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

The application will be running at `http://localhost:5173/`.

## 📁 Project Structure

```text
ott-platform/
├── public/                 # Static assets (favicon, etc.)
├── src/                    # Application source code
│   ├── components/         # Reusable UI components
│   │   ├── Card/           # Movie thumbnail component
│   │   ├── Hero/           # Featured movie banner
│   │   ├── Navbar/         # Main navigation & search
│   │   ├── Row/            # Horizontal content slider
│   │   └── Search/         # Search results view
│   ├── App.css             # Global layout styles
│   ├── App.jsx             # Main application component & routing
│   ├── data.js             # Mock movie database
│   ├── index.css           # CSS variables & base resets
│   └── main.jsx            # React entry point
├── .gitignore              # Git ignored files
├── eslint.config.js        # Linter configuration
├── index.html              # HTML template
├── package.json            # Project metadata & scripts
└── vite.config.js          # Vite configuration
```

## 🛠️ Configuration

Currently, the application relies on mock data located in `src/data.js`. No external API keys or environment variables are required to run the frontend. 

*To transition to a real backend, you would typically add an `.env` file for your API base URLs and keys.*

## 📈 Roadmap

- [ ] Integrate a real backend/API (e.g., TMDB API or a custom Node.js/Express server).
- [ ] Implement User Authentication (Login / Signup).
- [ ] Add User Profiles and "My List" feature.
- [ ] Implement a custom video player component.
- [ ] Enhance accessibility (a11y) across all interactive elements.
- [ ] Add unit and integration tests (Jest / React Testing Library).

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

This project is licensed under the MIT License. If no LICENSE file is present, it is recommended to add one.

## 👤 Author

**[Your Name / Username]**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgements

- Inspiration from top streaming platforms.
- Unsplash for placeholder imagery.
