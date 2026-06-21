<div align="center">

# 🎬 OTT Platform

**A Modern, Responsive Over-The-Top Media Platform Frontend**

[![React](https://img.shields.io/badge/React-19.2-blue.svg?style=flat&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF.svg?style=flat&logo=vite)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.18-CA4245.svg?style=flat&logo=reactrouter)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

A beautifully designed, high-performance streaming service interface. Built with modern web technologies to deliver a premium user experience with dynamic search, categorized content rows, and seamless navigation.

[Features](#features) • [Tech Stack](#tech-stack) • [Installation](#installation) • [Usage](#usage) • [Contributing](#contributing)

</div>

---

## 📖 Project Overview

The **OTT Platform** is an open-source frontend application that mimics the user experience of top-tier streaming services (like Netflix, Hulu, or Disney+). It exists to provide a solid foundational template for developers looking to build media-rich, responsive web applications.

Whether you're looking for a starter template for a video streaming service or a modern React learning resource, this repository provides a clean, maintainable architecture.

### Key Value Proposition

- ⚡ **Lightning Fast**: Powered by Vite and React 19.
- 🎨 **Premium UI/UX**: Designed with smooth animations and a responsive, mobile-first approach.
- 🔍 **Instant Search**: Real-time filtering of movies and TV shows.

---

## ✨ Features

- **Dynamic Hero Showcase**: Highlights featured content with high-quality imagery and metadata.
- **Categorized Content Rows**: Horizontally scrollable carousels for "Trending Now", "Action & Adventure", etc.
- **Real-Time Search**: Instant search functionality that filters content by title or category.
- **Dedicated Media Pages**: Separate, filterable views for "Movies" and "TV Shows".
- **Responsive Navigation**: Adaptive navbar that responds to scroll position and screen size.
- **Mock Data Engine**: Includes a pre-configured `data.js` file for immediate testing without a backend.

---

## 📸 Screenshots

_(Replace placeholder images with actual project screenshots)_

|                                               Home Page                                                |                                                  Search Interface                                                  |
| :----------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------: |
| <img src="https://via.placeholder.com/600x350?text=Home+Page+Screenshot" alt="Home Page" width="400"/> | <img src="https://via.placeholder.com/600x350?text=Search+Results+Screenshot" alt="Search Interface" width="400"/> |
|                             _Hero section and categorized scrolling rows._                             |                                      _Real-time dynamic search results grid._                                      |

---

## 🛠 Tech Stack

| Category       | Technology                                  | Description                                                       |
| -------------- | ------------------------------------------- | ----------------------------------------------------------------- |
| **Framework**  | [React 19](https://react.dev/)              | Core UI library for building component-driven interfaces.         |
| **Build Tool** | [Vite](https://vitejs.dev/)                 | Next-generation frontend tooling for ultra-fast HMR and building. |
| **Routing**    | [React Router v7](https://reactrouter.com/) | Declarative routing for Single-Page Applications.                 |
| **Icons**      | [Lucide React](https://lucide.dev/)         | Beautiful, consistent open-source icons.                          |
| **Styling**    | Vanilla CSS                                 | Modular, scoped CSS files ensuring clean design separation.       |
| **Linting**    | [ESLint](https://eslint.org/)               | Enforces code quality and consistency.                            |

---

## 🏗 Architecture Overview

The application follows a standard React SPA architecture:

- **`App.jsx`**: The entry point that manages global routing state and the main layout.
- **Components Layer (`src/components/`)**: Modular, reusable UI components (`Hero`, `Row`, `Card`, `Navbar`, `Search`).
- **Data Layer (`src/data.js`)**: A static JSON-like structure that serves as a mock backend, allowing the UI to be developed independently of API integration.
- **Styling**: Component-specific CSS files (e.g., `Hero.css`, `Row.css`) complement global styles defined in `index.css` and `App.css`.

---

## 🚀 Installation

Follow these steps to get the project running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18.0.0 or higher recommended)
- npm or yarn or pnpm

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/ott-platform.git
   cd ott-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:5173` to view the application.

---

## ⚙️ Configuration

Currently, the application runs on mock data and does not require external API keys.

However, if you plan to integrate a real backend (e.g., The Movie Database API), create a `.env` file in the root directory:

| Environment Variable | Description                                                                          |
| -------------------- | ------------------------------------------------------------------------------------ |
| `VITE_API_BASE_URL`  | The base URL for your backend or external API (e.g., `https://api.themoviedb.org/3`) |
| `VITE_API_KEY`       | Your secure API key                                                                  |

_Note: Environment variables in Vite must be prefixed with `VITE_` to be exposed to the client._

---

## 💻 Usage

### Local Development Workflow

The development environment is optimized for speed using Vite.

- Run `npm run dev` to start the local server with Hot Module Replacement (HMR).
- Edit files in `src/` - the browser will update instantly.

### Build Commands

- `npm run build`: Compiles the application for production into the `dist/` directory.
- `npm run preview`: Bootstraps a local static web server to preview the production build.
- `npm run lint`: Runs ESLint to check for code issues.

---

## 📁 Project Structure

```text
ott-platform/
├── public/                 # Static assets that bypass Vite's asset handling
├── src/                    # Source code
│   ├── assets/             # Images, SVGs, and global assets
│   ├── components/         # Reusable React components
│   │   ├── Card/           # Individual media item card
│   │   ├── Hero/           # Top hero banner component
│   │   ├── Navbar/         # Main navigation and search bar
│   │   ├── Row/            # Horizontal scrolling content rows
│   │   └── Search/         # Search results view and logic
│   ├── App.jsx             # Root component and Router configuration
│   ├── App.css             # Application-level styling
│   ├── data.js             # Mock data for movies and categories
│   ├── index.css           # Global CSS variables and resets
│   └── main.jsx            # React DOM entry point
├── .gitignore              # Ignored files and directories
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML template
├── package.json            # Project metadata and dependencies
└── vite.config.js          # Vite configuration
```

---

## 🗺 Roadmap

- [ ] **API Integration**: Replace `data.js` with real API calls (e.g., TMDB).
- [ ] **Authentication**: Add User Login/Signup functionality (Firebase/Supabase).
- [ ] **User Profiles**: Implement "My List" / Watchlist features.
- [ ] **Video Player Integration**: Embed a working video player modal for trailers.
- [ ] **Testing**: Implement unit tests with Vitest and React Testing Library.

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👤 Author

**Your Name**

- GitHub: [@Ahmad1765](https://github.com/Ahmad1765)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/ahmad-saleemm/)

---

_If you found this project helpful, please consider giving it a ⭐️!_
