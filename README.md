# LUMIÈRE Frontend

A production-ready frontend application for the LUMIÈRE skincare e-commerce platform — delivering a seamless shopping experience, personalized skincare recommendations, and a full admin dashboard.

---

✨ Features

🔐 Authentication
- Customer login & registration
- Admin & Product Manager login (RBAC)
- JWT-based authentication with protected routes
- Auto logout on token expiration (401 handling)

---
🛍️ Storefront (Client App)
- Browse products with filters & pagination
- Product details with variants, ingredients & reviews
- Add to cart & manage cart items
- Checkout flow with Stripe integration UI
- Order history & profile management

---

🧴 Skin Quiz & Recommendations
- Multi-step skin analysis quiz
- Personalized product recommendations
- Similar products based on ingredients

---

🛒 Cart & Checkout
- Full cart management (add/update/remove)
- Subtotal calculation
- Address selection
- Payment flow (Stripe client integration)

---

👩‍💼 Admin Dashboard
- Dashboard analytics (revenue, orders, products)
- Products management (CRUD, stock updates)
- Orders management & shipping updates

---

📦 Order Tracking
- Real-time order status tracking
- Timeline UI (processing → shipped → delivered)

---

⭐ Reviews & Ratings
- Submit & display product reviews
- Average rating display

---
🛠 Tech Stack

React TypeScript Vite TailwindCSS Ant Design Redux Toolkit React Query Axios React Router DOM

| Layer            | Technology                |
|------------------|--------------------------|
| Framework        | React 19 + Vite          |
| Language         | TypeScript               |
| Styling          | TailwindCSS + Ant Design |
| State (Client)   | Redux Toolkit            |
| State (Server)   | React Query              |
| API              | Axios                    |
| Routing          | React Router DOM         |

---
📁 Project Structure

├── src/
│ ├── core/ # App setup (store, router, providers, config)
│ │ ├── config/ # axios, react-query, env
│ │ ├── store/ # Redux store
│ │ ├── router/ # AppRouter
│ │ ├── providers/ # AppProvider
│ │ └── guards/ # ProtectedRoute + RoleGuard
│ │
│ ├── modules/
│ │ ├── client/ # Customer-facing app
│ │ │ ├── pages/
│ │ │ ├── features/
│ │ │ ├── routes/
│ │ │ └── layouts/
│ │ │
│ │ └── admin/ # Admin dashboard
│ │ ├── pages/
│ │ ├── features/
│ │ ├── routes/
│ │ └── layouts/
│ │
│ ├── shared/ # Shared logic (services, hooks, types, UI)
│ │ ├── components/
│ │ ├── ui/
│ │ ├── hooks/
│ │ ├── services/
│ │ ├── types/
│ │ └── constants/
│ │
│ └── modules/shared/ # Shared pages (e.g. 404)
│
├── .env
├── .env.example
├── package.json
└── vite.config.ts

---

🧠 State Management
Redux Toolkit (Client State)
auth → user, token, role
cart → items, subtotal
ui → global UI state
React Query (Server State)
products
orders
recommendations
dashboard analytics
🔐 Authentication Flow
JWT stored in Redux + localStorage
Axios interceptor attaches token
401 → auto logout
Role-based routing:
customer
admin
product_manager
🌐 Routing
Client
/
/products
/products/:productId
/quiz
/cart (protected)
/profile (protected)
Admin
/admin
/admin/dashboard
/admin/products
/admin/orders
📡 API Integration
All API calls go through shared/services
Axios instance handles:
JWT injection
global error handling
