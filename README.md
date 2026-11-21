# Softpro Innovation

A React storefront for electronics and robotics parts, backed by an Express API and MongoDB. Customers browse products and categories, manage a cart and delivery addresses, and review orders. The admin views cover catalog, inventory, users, orders and contact messages.

## Run locally

Install Node.js 22.12 or newer, npm and MongoDB. Start MongoDB before the API. Open a terminal in each directory.

1. In `server`, run `npm ci`. Copy `.env.example` to `.env`. Supply a JWT signing secret and your own Razorpay test key pair. The API checks these values on startup.
2. Run `npm run dev` in `server`. The default API origin is `http://localhost:5000`.
3. In `client`, run `npm ci` and then `npm run dev`. Open the address Vite prints. To use a different API host, copy the client environment example and set `VITE_API_ORIGIN` before starting or building Vite.
4. To verify the production UI, run `npm run build` in `client`. Run `npm run preview` there to inspect the output.

## Source map

| Directory | Responsibility |
| --- | --- |
| [client/src/pages](client/src/pages) | Storefront, customer account and admin screens |
| [server/routes](server/routes) | Express endpoints under `/api` |
| [server/models](server/models) | MongoDB document definitions |
| [server/uploads](server/uploads) | Product and category media served by the API |

The project retains its original [MIT license](LICENSE).
