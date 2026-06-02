# NASA Space Explorer

## Overview

NASA Space Explorer is a React application that allows users to search and explore real images from NASA's public image library. Users can search for planets, galaxies, astronauts, space missions, nebulae, and other astronomy-related topics to discover NASA photos and information in an easy-to-use interface.

The application consumes data from NASA's Image and Video Library API and presents results in a responsive card layout. Users can click on an image to view a larger version along with additional details.

## Problem Statement

Many users are interested in exploring space-related content but may find large information websites overwhelming or difficult to navigate. NASA Space Explorer provides a simple and engaging way to search NASA's vast image collection and discover space imagery from a single search interface.

## Target Users

* Space and astronomy enthusiasts
* Students and educators
* NASA fans
* Anyone interested in learning more about space exploration

## Features

* Search NASA's image library
* View images in a responsive gallery layout
* Autocomplete search suggestions
* Detailed image view with larger image and information
* Galaxy-themed user interface
* Client-side routing with React Router
* Loading and error handling states
* Responsive design for desktop and mobile devices

## Technologies Used

* React
* JavaScript (ES6+)
* React Router
* CSS3
* NASA Image and Video Library API
* Vite

## API Used

NASA Image and Video Library API

https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf

Example endpoint:

https://images-api.nasa.gov/search?q=mars&media_type=image

## Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/NASA-Space-Explorer.git
```

2. Navigate into the project folder:

```bash
cd NASA-Space-Explorer
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and visit:

```txt
http://localhost:5173
```

## Application Structure

```txt
src/
├── components/
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   ├── ImageCard.jsx
│   └── ImageList.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Explore.jsx
│   ├── PhotoDetails.jsx
│   └── About.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## Routes

| Route      | Description           |
| ---------- | --------------------- |
| /          | Home page             |
| /explore   | Search NASA images    |
| /photo/:id | View image details    |
| /about     | About the application |

## Future Improvements

* Save favorite images
* Search history
* NASA Astronomy Picture of the Day integration
* Mars Rover photo explorer
* Advanced filtering options
* Infinite scrolling
* Dark/light theme toggle

## Lessons Learned

This project provided experience working with React components, React Router, state management, API integration, asynchronous data fetching, conditional rendering, and responsive UI design. It also reinforced best practices for organizing a React application and handling user interactions.

## Author

Zayden Lanthier

Flatiron School Software Engineering Program
