# HomeoShop - MERN eCommerce Application

A complete eCommerce web application for selling homeopathy medicines, built with the MERN stack (MongoDB, Express.js, React.js, Node.js). The frontend UI is designed to closely resemble Amazon's layout and user experience.

## Features

### Frontend (React.js)
- Amazon-inspired UI with clean, responsive design
- Product listing and detail pages
- Shopping cart functionality
- Secure checkout process
- User authentication (login/register)
- Admin dashboard for product management
- Search and filter capabilities

### Backend (Node.js + Express)
- RESTful API design
- JWT-based authentication
- Role-based access control (Admin/User)
- CRUD operations for products, users, and orders
- Input validation and error handling

### Database (MongoDB)
- User, Product, and Order schemas
- Product ratings and reviews
- Order tracking

## Tech Stack

- **Frontend**: React.js, Redux Toolkit, React Router, Axios, CSS
- **Backend**: Node.js, Express.js, JWT, bcryptjs
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Plain CSS (Amazon-inspired design)

## Project Structure

```
homeo/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── features/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── .env
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd homeo
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   - Copy `.env` file and update the values:
     ```
     MONGO_URI=mongodb://localhost:27017/homeo-ecommerce
     JWT_SECRET=your_jwt_secret_here
     PORT=5000
     NODE_ENV=development
     ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your system

5. **Start the application**
   ```bash
   # Start backend server
   npm run server

   # In another terminal, start frontend
   npm run client

   # Or run both concurrently
   npm run dev
   ```

6. **Convert SVG images to PNG**
   ```bash
   python scripts/convert_svg_to_png.py
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order status (Admin only)

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Usage

1. **Register/Login** as a user or admin
2. **Browse products** on the home page or products page
3. **Add products to cart** and proceed to checkout
4. **Admins can manage** products, orders, and users via the admin dashboard

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.