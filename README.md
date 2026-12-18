# Bloomora — Flower & Plant E-Commerce

Bloomora is a responsive, frontend-only e-commerce application
designed for discovering and purchasing flowers, indoor plants,
flowering plants, and gardening essentials through a simulated
shopping experience.

The project demonstrates modern React development, component-based
architecture, centralized state management, business logic,
automated testing, and production deployment.

## Live Demo

https://bloomora-lake.vercel.app

## GitHub Repository

https://github.com/anudeep120803/bloomora

## Features

### Product Discovery

- Product catalogue with 12 products
- Category-based browsing
- Advanced product search
- Debounced search input
- Price-range filtering
- Space-based product filtering
- Product sorting
- Product details with pricing and availability
- Out-of-stock product handling

### Shopping Cart

- Add, update, and remove products
- Reusable shopping cart drawer
- Stock-based quantity validation
- Dynamic subtotal and discount calculations
- Coupon code validation
- Delivery charge calculations
- Persistent cart using LocalStorage

### Wishlist

- Save and remove favourite products
- Wishlist count in navigation
- Persistent wishlist across browser refreshes

### Checkout and Orders

- Customer information validation
- Dynamic order summary
- Simulated UPI, card, and cash-on-delivery options
- Payment success and failure handling
- Unique demo order references
- Order confirmation page
- Persistent browser-based order history

### Plant Finder

A rule-based recommendation system that ranks available plants
according to user preferences, including:

- Room or placement
- Available sunlight
- Preferred care level
- Maximum budget

### Bouquet Builder

- Select available flower arrangements
- Customize quantities
- Calculate subtotal dynamically
- Validate available stock
- Add selected arrangements to the shopping cart

### Razorpay Payment Sandbox

A separate developer demonstration of Razorpay-hosted test checkout.

- Configurable external test payment link
- HTTPS and payment-domain validation
- Independent sandbox payment experience
- No payment API secrets stored in the frontend

The Razorpay demonstration uses a fixed test payment amount and
does not create or verify Bloomora orders.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| JavaScript | Application and business logic |
| HTML5 | Semantic page structure |
| CSS3 | Styling and responsive layouts |
| React Router DOM | Client-side navigation |
| Context API | Shared application state |
| useReducer | Shopping cart state management |
| React Hooks | State, effects, and reusable logic |
| LocalStorage | Browser-based data persistence |
| Lucide React | Interface icons |
| Node.js Test Runner | Automated unit testing |
| ESLint | Static code analysis |
| Vite | Development and production build tooling |
| Git and GitHub | Version control |
| Vercel | Production deployment |

## Application Architecture

```mermaid
flowchart TD
    U[User] --> UI[React Components and Pages]
    UI --> R[React Router]
    UI --> H[Custom Hooks]
    H --> C[Context Providers]
    C --> CR[Cart Reducer]
    UI --> S[Services and Utilities]
    S --> D[Local Product Data]
    CR --> L[LocalStorage]
    C --> L
    S --> L
    UI --> P[Payment Sandbox]
    P --> RP[Razorpay Test Checkout]
```

The application separates presentation, state management,
business rules, product data, and browser persistence into
independent modules.

## Project Structure

```text
bloomora/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── cart/
│   │   ├── common/
│   │   ├── home/
│   │   ├── layout/
│   │   └── product/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── reducers/
│   ├── services/
│   ├── tests/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── docs/
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js compatible with the installed Vite version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/anudeep120803/bloomora.git
```

Navigate to the project directory:

```bash
cd bloomora
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## Optional Razorpay Sandbox Configuration

The primary shopping workflow does not require any environment
variables.

To enable the separate Razorpay sandbox demonstration, create
a `.env.local` file in the root directory:

```env
VITE_RAZORPAY_TEST_URL=YOUR_RAZORPAY_TEST_PAYMENT_LINK
```

Use only a valid Razorpay Test Mode payment link.

Never include Razorpay API secrets, production payment credentials,
or sensitive information in frontend environment variables.

Restart the development server after updating environment variables.

The hosted payment link is intentionally not configured in the
public deployment by default.

## Automated Testing

The project contains 73 automated unit tests covering important
business logic.

| Testing Module | Number of Tests |
| --- | ---: |
| Shopping cart reducer | 13 |
| Cart pricing and coupons | 10 |
| Wishlist | 8 |
| Checkout validation | 9 |
| Order service | 12 |
| Plant recommendations | 8 |
| Bouquet Builder | 6 |
| Payment URL validation | 7 |
| Total | 73 |

Run the complete test suite:

```bash
node --test src/tests/cartReducer.test.js src/tests/cartPricing.test.js src/tests/wishlist.test.js src/tests/checkoutValidation.test.js src/tests/orderService.test.js src/tests/plantRecommendation.test.js src/tests/bouquetBuilder.test.js src/tests/paymentProvider.test.js
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Deployment

Bloomora is deployed on Vercel using the GitHub repository.

The application uses Vite's production build and a `vercel.json`
rewrite configuration to support React Router deep links.

## Design Principles

- Reusable and maintainable React components
- Separation of concerns
- Centralized state management
- Immutable state updates
- Derived state for pricing calculations
- Defensive programming and input validation
- Responsive CSS layouts
- Accessible labels and keyboard interactions
- Automated testing of business rules

## Project Scope and Limitations

Bloomora is an independent frontend portfolio project.

- Product information is supplied by local application data.
- Inventory validation is performed on the client.
- Cart, wishlist, and demo orders are stored in the browser.
- No backend server or database is connected.
- No real user authentication is implemented.
- No commercial orders are fulfilled.
- Customer checkout payments are simulated.
- The Razorpay sandbox is separate from the shopping workflow.
- Production payment processing would require a backend and
  server-side payment verification.

## Future Enhancements

- Backend REST API integration
- Database-backed products and inventory
- Secure user authentication
- Server-side payment verification
- Real-time order tracking
- Administrative inventory management
- Persistent cross-device shopping accounts

## Author

**Patlola Anudeep Reddy**

GitHub: https://github.com/anudeep120803

## Disclaimer

This application is intended for educational and portfolio
demonstration purposes. Use fictional customer information
and test payment credentials only.

No real money is charged by Bloomora's simulated checkout.