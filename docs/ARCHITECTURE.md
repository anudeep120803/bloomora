# Bloomora — Technical Architecture

## 1. Project Overview

Bloomora is a frontend-only e-commerce single-page application
built with React, JavaScript, CSS, and Vite.

It demonstrates product discovery, shopping cart management,
wishlist persistence, simulated checkout, order history,
plant recommendations, and external sandbox payment redirection.

## 2. Architectural Layers

### Presentation Layer

Located in `src/components` and `src/pages`.

Responsibilities:

- Render the user interface.
- Handle user interactions.
- Display product information and order summaries.
- Present validation messages.
- Support responsive layouts.

### State Management Layer

Located in `src/context`, `src/hooks`, and `src/reducers`.

Responsibilities:

- Manage shared cart and wishlist state.
- Expose reusable state-management hooks.
- Perform predictable and immutable cart transitions.
- Synchronize supported state with browser storage.

### Business Logic Layer

Located in `src/utils` and `src/services`.

Responsibilities:

- Product lookup and filtering.
- Cart price calculations.
- Coupon validation.
- Stock and quantity validation.
- Checkout input validation.
- Plant recommendations.
- Bouquet calculations.
- Demo order creation.
- Payment URL validation.

### Data Layer

Located in `src/data` and browser LocalStorage.

Responsibilities:

- Supply the static product catalogue.
- Define product categories and customer preferences.
- Persist the cart, wishlist, and demo order history locally.

## 3. Shopping Cart Flow

```mermaid
flowchart TD
    A[User selects product] --> B[Cart action]
    B --> C[Cart reducer]
    C --> D{Valid stock and quantity?}
    D -->|Yes| E[Update cart state]
    D -->|No| F[Reject invalid operation]
    E --> G[Calculate cart totals]
    E --> H[Persist browser state]
    G --> I[React updates the interface]
```

## 4. Checkout Flow

```mermaid
flowchart TD
    A[Shopping cart] --> B[Checkout form]
    B --> C{Valid customer details?}
    C -->|No| D[Display validation errors]
    C -->|Yes| E[Review order]
    E --> F[Simulated payment]
    F -->|Failure| G[Preserve cart and allow retry]
    F -->|Success| H[Create demo order]
    H --> I[Persist order]
    I --> J[Clear shopping cart]
    J --> K[Order confirmation]
```

Cash-on-delivery is represented as a demo order with payment due.

## 5. Plant Recommendation Flow

```mermaid
flowchart TD
    A[User preferences] --> B[Available plant catalogue]
    B --> C[Apply stock and budget constraints]
    C --> D[Evaluate preference matches]
    D --> E[Rank matching plants]
    E --> F[Display recommended products]
```

The recommendation system is rule-based and does not use
machine learning or artificial intelligence.

## 6. Payment Sandbox Flow

```mermaid
flowchart LR
    A[Payment Sandbox page] --> B[Configured test URL]
    B --> C{Valid allowed URL?}
    C -->|No| D[Show unavailable message]
    C -->|Yes| E[Open Razorpay hosted checkout]
```

The external Razorpay checkout does not confirm Bloomora orders
or modify shopping cart state.

## 7. Browser Persistence

LocalStorage is used to retain supported application data across
browser refreshes.

Browser data is local to the browser and origin.

LocalStorage is not a secure database and must not be used to
store payment secrets, passwords, or sensitive customer data.

## 8. Testing Strategy

The application uses Node.js automated unit tests for:

- Cart state transitions
- Pricing and coupon rules
- Wishlist operations
- Checkout validation
- Demo order services
- Recommendation logic
- Bouquet calculations
- Payment URL validation

Manual testing covers navigation, responsive layouts,
keyboard interactions, and the complete shopping workflow.

## 9. Deployment Architecture

```mermaid
flowchart LR
    A[Local development] --> B[GitHub repository]
    B --> C[Vercel build]
    C --> D[Vite static output]
    D --> E[Public website]
    E --> F[Browser]
```

Vercel serves the compiled frontend application.

React Router resolves application routes through the
single-page application rewrite configuration.

## 10. Production Limitations

The current project is intentionally frontend-only.

A commercial implementation would require:

- Backend authentication and authorization
- Authoritative inventory management
- Server-side pricing validation
- Secure payment order creation
- Payment signature verification
- Persistent database storage
- Order fulfillment and monitoring