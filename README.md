
# Bloomora

Bring nature closer to home.

Bloomora is a modern botanical e-commerce frontend
application built using React, JavaScript, HTML5 and CSS3.

It demonstrates an online shopping experience for fresh
flowers, indoor plants, flowering plants and gardening
essentials.

## Project Status

Currently in active development.

The storefront, product catalogue, advanced filtering,
live search and product sorting have been implemented.

## Implemented Features

### Storefront

- Custom botanical design system
- Responsive navigation and homepage
- Featured product collections
- Data-driven category cards
- Shop by Space navigation
- Plant Finder promotional interface
- Shared website footer
- Route-based scroll management

### Product Catalogue

- Structured dataset containing 12 sample products
- Reusable product card components
- Product service layer
- Dynamic product preview routes
- Dynamic product counts
- Indian currency formatting
- Automatic discount calculations
- Stock availability indicators
- Responsive product grids
- Empty-result handling

### Advanced Filtering

- Category filtering
- Room-based product filtering
- Maximum price filtering
- Sunlight filtering
- Plant care difficulty filtering
- Plant size filtering
- Stock availability filtering
- Removable filter chips
- URL-based filter persistence
- Combined multi-condition filtering

### Search and Sorting

- Live case-insensitive product search
- Search by name, category and description
- Multi-word searching
- Product name suggestions
- Custom debounce hook
- Recent search history
- LocalStorage persistence
- Six product sorting options
- Combined search, filtering and sorting
- Memoised product results

### Frontend Engineering Practices

- Component composition
- Service-layer architecture
- Separation of concerns
- Reusable utility functions
- Custom React hooks
- Controlled form inputs
- CSS Grid and Flexbox
- Responsive media queries
- Semantic HTML
- Basic keyboard accessibility
- Lazy loading of photographs

## Technology Stack

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Router
- Lucide React
- ESLint
- Browser LocalStorage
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
    │   ├── hooks/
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

Structured product data is separated from presentation
components and accessed through a reusable service layer.

React Router manages application navigation and stores
catalogue preferences in URL query parameters.

A custom React hook debounces live product searches,
while memoisation helps avoid unnecessary recalculation
of the product results.

Browser LocalStorage is used for non-sensitive recent
search preferences.

## Planned Features

- Expanded product catalogue
- Complete product details pages
- Shopping cart and wishlist
- Context API and useReducer
- Persistent cart state
- Multi-step checkout and validation
- Simulated payment workflow
- Demo order history and tracking
- Interactive Plant Finder
- Custom bouquet builder
- Plant care dashboard
- Automated frontend testing
- Performance optimisation
- Production deployment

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
