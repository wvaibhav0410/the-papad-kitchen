# The Papad Kitchen - React Storefront

A beginner-friendly React + Vite storefront with product categories, search, cart, delivery form and WhatsApp order handoff.

## Run on your computer

1. Install Node.js (LTS) from https://nodejs.org/
2. Extract this ZIP.
3. Open the `the-papad-kitchen` folder in VS Code.
4. Open Terminal in VS Code and run:

```bash
npm install
npm run dev
```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## Important setup before publishing

### 1. Update product names and prices
Open `src/products.js`. Edit the product list. Each product has:
- `id`: unique number
- `name`: product name
- `category`: Papad, Snacks, Powders or Oils
- `weight`: pack size
- `price`: price in rupees
- `emoji`: temporary visual
- `description`: short product description

You can add more products by copying one product object and changing its values.

### 2. Set your WhatsApp order number
Open `src/App.jsx` and update `WHATSAPP_NUMBER` near the top. Use country code and number without plus sign or spaces. Example format for India: `919XXXXXXXXX`.

The starter uses the contact number visible in the supplied logo as the default. Confirm it is the correct number before publishing.

### 3. Replace temporary product visuals
The product cards currently use emoji illustrations so the site works immediately. Add your real product photos in `src/assets`, then change each product in `src/products.js` to include an image path and update the product card in `src/App.jsx` to display it.

### 4. Build for deployment

```bash
npm run build
```

The production website will be created in the `dist` folder. Deploy that folder using Netlify or another static hosting provider.

## What this starter does / does not do

- Orders are sent to WhatsApp for manual confirmation.
- It does not charge cards or UPI online.
- It does not have an admin dashboard or database yet.
- Delivery availability and charges are confirmed manually.
- Prices in the sample product list are placeholders. Replace them with your actual prices.
