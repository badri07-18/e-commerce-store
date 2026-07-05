# TechStore - Simple E-Commerce Application

A modern, responsive, and fully functional e-commerce website built for a college internship/project submission.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JWT (JSON Web Tokens), bcryptjs

## Features
- **User Authentication**: Registration, Login, Logout, Protected routes.
- **Product Management**: View products, details, search by keyword, filter by category.
- **Shopping Cart**: Add to cart, adjust quantities, remove items, localStorage persistence.
- **Order Processing**: Place orders, calculate totals, view order history.
- **Design System**: Mobile-first responsive design, modern UI, glassmorphism headers, hover animations.

## Project Structure
```text
ecommerce-store/
├── client/                 # Frontend Code
│   ├── css/index.css       # Main stylesheet
│   ├── js/app.js           # Main Javascript logic & API calls
│   ├── index.html          # Home page
│   ├── products.html       # Products listing
│   ├── product.html        # Product details
│   ├── cart.html           # Shopping cart
│   ├── checkout.html       # Checkout process
│   ├── login.html          # User login
│   ├── register.html       # User registration
│   └── orders.html         # Order history
├── server/                 # Backend Code
│   ├── config/db.js        # MongoDB connection
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Auth middlewares
│   ├── models/             # Mongoose schemas
│   └── routes/             # Express routes
├── .env                    # Environment variables
├── package.json            # Node dependencies
├── seeder.js               # Script to seed database
└── server.js               # Entry point
```

## Installation Instructions

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed on your machine.
2. **Clone/Setup**: Navigate to this directory in your terminal.
3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Environment Variables**:
   Ensure the `.env` file exists in the root directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
   JWT_SECRET=super_secret_jwt_key_change_in_production
   ```
   *Note: Ensure your local MongoDB instance is running.*

5. **Seed the Database**:
   Run the seeder script to populate sample products and an admin user into the database:
   ```bash
   node seeder.js
   ```

## Run Instructions

1. Start the server (runs both backend and serves frontend):
   ```bash
   npm run server
   ```
   *Alternatively, if you haven't added the script, just run `node server.js`.*
   
2. Open your browser and navigate to:
   ```
   http://localhost:5000
   ```

## Sample Accounts (from seed data)
- **Email**: admin@example.com
- **Password**: password123
*(Or register a new account via the UI)*

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)

### Products
- `GET /api/products` - Get all products (supports `?keyword=` and `?category=`)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/myorders` - Get logged-in user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
