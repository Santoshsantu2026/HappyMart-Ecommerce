# Happy Mart

## Run locally

Use Node.js 22.2 or newer. Install dependencies with `npm install`, then copy
`.env.example` to `.env` and add your Razorpay **Test Mode** Key ID and Key
Secret. Keep the Key Secret in `.env`; do not add it to frontend code or commit
it.

Start each service in its own terminal:

1. `npx json-server --watch src/appdata/appdata.json --port 4000`
2. `npm run server`
3. `npm run dev`

The cart creates Razorpay orders on the server, shows the available UPI, card,
netbanking, and wallet options in Razorpay Checkout, verifies the payment
signature and captured status on the server, and removes only the cart entries
included in the paid order. Use Razorpay test credentials and test payment
methods before considering live keys.

This project currently uses an unauthenticated JSON Server and a shared cart.
It is a local/demo integration, not ready to accept real customer payments.
Before going live, use authenticated per-customer carts, a production database,
HTTPS, and configured Razorpay webhooks and operational order handling.