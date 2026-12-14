
# Bloomora

Bring nature closer to home.

Bloomora is a modern botanical e-commerce frontend
application built using React, JavaScript, HTML5 and CSS3.

It demonstrates an online shopping experience for
fresh flowers, indoor plants, flowering plants and
gardening essentials.

## Project Status

Currently in active development.

The responsive storefront, navigation system and
initial product catalogue have been implemented.

## Implemented Features

### Storefront

- Custom botanical design system
- Responsive desktop and mobile navigation
- Premium homepage and promotional sections
- Data-driven category cards
- Featured product collections
- Shop by Space navigation
- Plant Finder promotional interface
- Shared website footer
- Route-based scroll management

### Product Catalogue

- Structured dataset containing 12 sample products
- Reusable product card components
- Product service layer
- Dynamic product preview routes
- URL-based category filtering
- Room-based product filtering
- Dynamic product counts
- Indian currency formatting
- Automatic discount calculations
- Stock availability indicators
- Empty-result handling
- Responsive product grids
- Mobile collection navigation

### Frontend Practices

- Component composition
- Separation of data and presentation
- Reusable utility functions
- CSS Grid and Flexbox
- CSS variables and responsive media queries
- Semantic HTML
- Basic keyboard accessibility
- Lazy loading of product photographs

## Planned Features

- Expanded product catalogue
- Advanced price and plant-care filters
- Product sorting
- Live search and debouncing
- Complete product details pages
- Shopping cart and wishlist
- Context API and useReducer
- LocalStorage persistence
- Multi-step checkout and validation
- Simulated payment workflow
- Demo order history and tracking
- Interactive Plant Finder
- Custom bouquet builder
- Plant care dashboard
- Automated frontend testing
- Performance optimisation
- Production deployment

## Technology Stack

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Router
- Lucide React
- ESLint
- Git and GitHub

## Project Structure

    bloomora/
    ├── public/
    │   └── images/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── common/
    │   │   ├── home/
    │   │   ├── layout/
    │   │   └── product/
    │   ├── data/
    │   ├── pages/
    │   ├── services/
    │   ├── utils/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── docs/
    ├── index.html
    ├── package.json
    └── README.md

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git

### Installation

    git clone https://github.com/anudeep120803/bloomora.git
    cd bloomora
    npm ci

### Development Server

    npm run dev

Open the local URL displayed in the terminal.

### Code Quality

    npm run lint

### Production Build

    npm run build

Production files are generated in the dist directory.

## Architecture

Bloomora follows a component-based frontend architecture.

The product dataset contains structured product
information, category attributes, stock quantities
and plant-specific properties.

The service layer provides reusable product retrieval
and filtering functions.

React components consume this data and display
responsive shopping interfaces.

React Router manages navigation and URL-based
collection filtering.

## Project Scope

Bloomora is an independent frontend portfolio project.

Product prices, ratings, stock quantities and reviews
are illustrative demonstration data.

The project does not currently process real orders,
payments or commercial transactions.

Some application routes remain placeholders while
additional functionality is being developed.

## Image Credits

Photographs are sourced from Unsplash and Pexels.

See [Image Credits](docs/image-credits.md)
for source information and licensing details.

## Developer

Anudeep Reddy

GitHub: https://github.com/anudeep120803
