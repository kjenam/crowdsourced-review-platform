# Crowdsourced Review Platform

A comprehensive full-stack application built for local business discovery and community-driven reviews. Users can find nearby establishments using the Google Places API, share their experiences, and participate in a moderated review ecosystem.

## 🚀 Key Features

### User Experience
* **Secure Authentication**: User registration and login powered by JWT (JSON Web Tokens) and bcrypt password hashing.
* **Nearby Business Discovery**: Integration with Google Places API to fetch local restaurants and businesses based on user coordinates.
* **Business Details**: Detailed views for specific businesses, including descriptions and approved reviews.
* **Photo Integration**: Dynamic business photos retrieved directly from the Google Place Photos service.
* **Global Auth State**: Seamless session management using React Context API.

### Review & Moderation System
* **Submission**: Authenticated users can submit reviews with ratings and comments.
* **Admin Moderation**: Private dashboard for administrators to review, approve, or reject pending submissions.
* **Rating Aggregation**: Automatic calculation and update of a business's average rating and total review count upon review approval.

---

## 🛠️ Tech Stack

### Backend
* **Runtime**: Node.js
* **Framework**: Express.js
* **Database**: MongoDB with Mongoose ODM
* **Security**: `jsonwebtoken` for session management and `bcryptjs` for security.
* **API Interactions**: `axios` for external API requests (Google Places).

### Frontend
* **Library**: React 19 (Vite)
* **Routing**: React Router DOM 7
* **State Management**: React Context API
* **HTTP Client**: Axios

---

## 📂 Project Structure

```text
crowdsourced-review-platform-Ankush/
├── backend/
│   ├── middleware/    # Authentication and Admin authorization logic
│   ├── models/        # Mongoose schemas (User, Business, Review)
│   ├── routes/        # Express API endpoints
│   ├── server.js      # Server entry point and database connection
│   └── package.json   # Backend dependencies and scripts
└── frontend/
    ├── src/
    │   ├── components/# Reusable UI (Navbar, PrivateRoute, ReviewForm)
    │   ├── context/   # Authentication Context Provider
    │   ├── pages/     # Main views (BusinessList, AdminDashboard, Auth)
    │   └── App.jsx    # Main application routing logic
    └── package.json   # Frontend dependencies and Vite config
```
## ⚙️ Setup & Configuration

### Prerequisites
* **Node.js**: Ensure Node.js is installed on your machine.
* **MongoDB**: A running MongoDB instance is required.
* **Google Cloud Platform**: A project with the **Places API** enabled.

### Environment Variables
Create a `.env` file in the `backend/` directory with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_uri
JWT_SECRET=your_jwt_signing_secret
GOOGLE_MAPS_API_KEY=your_google_places_api_key
```
## 🚀 Installation

### Clone the Repository

Begin by cloning the project to your local machine.

```bash
git clone <repository-url>
cd crowdsourced-review-platform
```

## Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Frontend Setup

Navigate to the frontend directory:

```bash
cd ../frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 🧪 API Endpoints

### Authentication

- **POST** `/api/auth/register`: Create a new user account.
- **POST** `/api/auth/login`: Authenticate and receive a JWT.

### Businesses

- **GET** `/api/business/nearby`: Search for businesses by latitude, longitude, and radius.
- **GET** `/api/business/:id`: Retrieve business details and approved reviews.
- **GET** `/api/business/photo/:photoReference`: Get a dynamic photo URL.

### Reviews

- **POST** `/api/reviews`: Submit a new review (Requires Authentication).
- **GET** `/api/reviews/pending`: Fetch all reviews awaiting moderation (Requires Admin access).
- **PATCH** `/api/reviews/:id/approve`: Approve a review and update business stats (Requires Admin access).
- **PATCH** `/api/reviews/:id/reject`: Reject a submission (Requires Admin access).
