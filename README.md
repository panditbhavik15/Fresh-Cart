# 🛒 FreshCart

FreshCart is a grocery store web app. One Express server serves a plain HTML, CSS and JavaScript frontend and a JSON API for products, the cart and orders.

No build step and no frontend framework. Start the server and the app runs.

## Features

- **Product catalog** — 31 grocery items in 6 categories: Fruits, Vegetables, Dairy, Bakery, Beverages and Snacks.
- **Search and filter** — search by name, description or category, and filter by category.
- **Cart** — add items, change quantities, remove items, clear the cart, and see item count and total price.
- **Checkout** — enter name, email, phone and address, then place the order.
- **Order history** — list all orders and open one order.
- **Responsive layout** — works on phone, tablet and desktop.

The cart and orders are kept in memory. Restarting the server clears them.

## Tech stack

| Part | Used |
| --- | --- |
| Server | Node.js, Express 4 |
| Frontend | HTML, CSS, vanilla JavaScript (`public/`) |
| IDs | `uuid` |
| CORS | `cors` |
| Lint and test | Deno 1.x (`deno lint`, `deno test -A`) |

## Getting started

### Prerequisites

- Node.js 18 or later
- npm

### Install and run

```bash
git clone https://github.com/panditbhavik15/Fresh-Cart.git
cd Fresh-Cart
npm install
npm start
```

Open <http://localhost:3000>.

### Change the port

The server reads one setting, `PORT`. The default is `3000`. Set it in your shell before you start the server:

```bash
PORT=4000 npm start
```

`.env.example` lists that setting for hosting services that load a `.env` file. Node.js does not read a `.env` file by itself, so a `.env` file alone changes nothing.

The server has no other settings. There is no database, no login and no payment provider.

## Project structure

```
Fresh-Cart/
├── server.js              # Express app: static files, API routes, SPA fallback
├── package.json
├── deno.json              # Lint and test settings for CI
├── data/
│   └── products.js        # Product catalog (in-memory data)
├── routes/
│   ├── products.js        # /api/products
│   ├── cart.js            # /api/cart
│   └── orders.js          # /api/orders
├── public/
│   ├── index.html         # Single page
│   ├── css/styles.css
│   └── js/app.js          # All frontend logic
├── tests/
│   └── products.test.js   # Deno tests for the product data
└── .github/workflows/deno.yml
```

## API

Base path: `/api`. All responses are JSON with a `success` field.

### Products

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/products` | List products. Query: `category`, `search`. |
| `GET` | `/api/products/categories` | List the category names. |
| `GET` | `/api/products/:id` | One product, or 404. |

### Cart

| Method | Path | Body | Description |
| --- | --- | --- | --- |
| `GET` | `/api/cart` | — | Cart items with subtotals, item count and total. |
| `POST` | `/api/cart` | `{ "productId": "f1", "quantity": 1 }` | Add an item or increase its quantity. |
| `PUT` | `/api/cart/:productId` | `{ "quantity": 3 }` | Set the quantity. Zero or less removes the item. |
| `DELETE` | `/api/cart/:productId` | — | Remove one item. |
| `DELETE` | `/api/cart` | — | Clear the cart. |

### Orders

| Method | Path | Body | Description |
| --- | --- | --- | --- |
| `POST` | `/api/orders` | `{ "name": "", "email": "", "phone": "", "address": "" }` | Place an order from the current cart and clear the cart. |
| `GET` | `/api/orders` | — | List orders, newest first. |
| `GET` | `/api/orders/:id` | — | One order, or 404. |

Example:

```bash
curl http://localhost:3000/api/products?category=Dairy
```

## Lint and test

The CI workflow runs Deno lint and Deno tests. You can run the same steps locally:

```bash
deno lint
deno test -A
```

`deno.json` keeps lint out of `public/` (browser code) and lets the Node server use Node globals. `npm test` is not defined.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). For a security problem, read [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).

## Author

Bhavik Pandit — <https://github.com/panditbhavik15>
