# STYASHION — Women's Clothing MERN Store

A responsive college-project e-commerce website for women's clothing, built with React + Vite, Node.js, Express, and MongoDB/Mongoose. The backend runs with `npm start` (no nodemon required).

## Main customer pages
1. Home — full hero photo, featured products, and shopping links.
2. Shop — product catalogue, search, and category filters.
3. Collections — category cards for Dresses, Kurtis, Tops, Ethnic Wear, and Bottoms.
4. Our Story — brand information and values.
5. Contact — contact form UI.

Additional pages: Product Details, Cart, Login, Create Account, Delivery/Checkout, and My Account/Orders. Buying is gated behind login. Registered customers can place demo orders that are saved to MongoDB; this project does not collect online payments.

## Admin features
- Admin dashboard with product counts, order counts, and order value.
- Product CRUD: create, read, update, and delete product records in MongoDB.
- Load the starter women's clothing catalogue.
- View orders and update their status.
- No JWT or JWT_SECRET is used. For this classroom demonstration, the frontend sends the logged-in user's MongoDB ID in the `x-user-id` header, and the backend checks the user's role.

**Important learning-project limitation:** The `x-user-id` approach is easy to understand for a classroom demo, but it is not secure enough for a real public shopping website because a user ID can be copied or changed. Use proper sessions or another secure authentication method before deployment. For this classroom-only version, passwords are stored as plain text because `bcryptjs` was removed at your request. This is unsafe for real websites; never deploy this version or use a real password.

## Requirements
- Node.js 18+ (a newer version is also fine)
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## 1. Configure the backend
Open `backend/.env` and set:

- `MONGO_URI`: local MongoDB URI or your MongoDB Atlas URI.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: credentials for the initial admin account. Use only a temporary classroom-demo password; this version stores it as plain text.
- `FRONTEND_URL`: normally `http://localhost:5173`.

The initial admin account is created automatically on the first backend startup if that email does not already exist. If it already exists, its password is not reset automatically.

In a terminal:

```bash
cd backend
npm install
npm start
```

Backend runs at `http://localhost:8000`.

## 2. Start the frontend
Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## 3. First use
1. Make sure MongoDB is running and the backend terminal says MongoDB connected.
2. Log in using the admin email and password from `backend/.env`.
3. Open **Admin dashboard** and choose **Load starter catalogue** to add the sample products.
4. Add, edit, or delete products in the dashboard. Changes are stored in MongoDB.
5. Register a customer account to test the purchase flow, then add a product to the bag and place a demo order.

## API overview
- `POST /api/auth/register` — customer registration
- `POST /api/auth/login` — login; returns the user details without a JWT
- `GET /api/auth/me` — current user from the `x-user-id` header
- `GET /api/products` and `GET /api/products/:id` — read products
- `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id` — admin product CRUD
- `POST /api/products/seed` — load the starter catalogue as admin
- `POST /api/orders` — create a demo order for the logged-in customer
- `GET /api/orders/mine` — customer's orders
- `GET /api/orders` and `PATCH /api/orders/:id/status` — admin order management

## Notes
- Product/editorial images are loaded from Unsplash URLs, so an internet connection is needed to see those images. The URLs are not locally bundled image files.
- The hero image uses `object-fit: contain` so the full photo is visible rather than cropped.
- The contact form is a UI demonstration; it does not send email.
- Checkout records an order in MongoDB. Payment gateway integration is not included.
