# ProShop - React E-Commerce (Fake Store API)

## How to run it

1. Open a terminal inside this folder.
2. Install the dependencies:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npm run dev
   ```
4. Open the link it prints (usually http://localhost:5173)

## What's inside

- `src/api/store.js` — all calls to https://fakestoreapi.com
- `src/context/CartContext.jsx` — cart logic (add / remove / update quantity), shared across the app
- `src/components/` — reusable pieces: Header, ProductCard, CategoryFilter
- `src/pages/` — the 3 screens: Home, ProductDetails, Cart
- `src/App.jsx` — sets up the routes and wraps everything with CartProvider

## Pages

- `/` — product grid with category filter
- `/product/:id` — single product details
- `/cart` — cart with quantity controls and total
