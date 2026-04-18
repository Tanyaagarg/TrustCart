# 🛒 TrustCart – Smart Product Review Platform with AI Spam Detection

A full-stack web application where users browse products, add items to a cart, submit reviews, and an ML model automatically classifies reviews as **genuine** or **spam** in real time.

---

## 🧱 Tech Stack

| Layer      | Technology                            |
|------------|---------------------------------------|
| Frontend   | React 18, React Router v6             |
| Backend    | Node.js, Express.js                   |
| Database   | MongoDB + Mongoose                    |
| Auth       | JWT (JSON Web Tokens) + bcrypt        |
| ML Model   | Python, scikit-learn (TF-IDF + Naive Bayes) |
| ML API     | Flask REST service                    |

---

## 📁 Project Structure

```
trustcart/
├── backend/                  # Express.js API server
│   ├── models/               # Mongoose schemas (User, Product, Review)
│   ├── routes/               # auth.js, products.js, reviews.js
│   ├── middleware/            # JWT auth middleware
│   ├── server.js             # Entry point
│   ├── .env.example          # Environment variable template
│   └── package.json
│
├── frontend/                 # React SPA
│   ├── public/               # index.html
│   └── src/
│       ├── context/          # AuthContext (global user state)
│       ├── utils/            # api.js (axios client)
│       ├── components/       # Navbar, ProductCard, ReviewCard, ReviewForm, StarRating
│       ├── pages/            # LoginPage, SignupPage, ProductListPage, ProductDetailPage, CartPage
│       ├── App.js            # Router + protected routes
│       ├── index.js
│       └── index.css         # Design system (CSS variables, animations)
│
├── ml-model/                 # Python ML service
│   ├── train_model.py        # Train TF-IDF + Naive Bayes, saves spam_model.pkl
│   ├── app.py                # Flask API (/predict, /batch-predict, /health)
│   ├── requirements.txt
│   └── spam_model.pkl        # Generated after training
│
├── seed/                     # MongoDB seed data
│   ├── seedProducts.js       # Inserts 8 dummy products
│   └── package.json
│
└── README.md
```

---

## ⚙️ Prerequisites

- **Node.js** v18+ and npm
- **MongoDB** running locally on port 27017 (or provide Atlas URI)
- **Python 3.9+** and pip

---

## 🚀 Setup & Run (Step by Step)

### Step 1 – Clone & enter project

```bash
cd trustcart
```

---

### Step 2 – Train the ML Model

```bash
cd ml-model
pip install -r requirements.txt
python train_model.py       # Trains model, saves spam_model.pkl
python app.py               # Starts Flask service on http://localhost:8000
```

✅ Keep this terminal running.

---

### Step 3 – Start the Backend

```bash
cd backend
npm install
npm run dev                 # Starts on http://localhost:5000
```

✅ Keep this terminal running.

---

### Step 4 – Seed the Database

```bash
cd seed
npm install
node seedProducts.js        # Inserts 8 dummy products into MongoDB
```

---

### Step 5 – Start the Frontend

```bash
cd frontend
npm install
npm start                   # Opens http://localhost:3000
```

---

## 🌐 API Documentation

### Auth Endpoints

#### `POST /api/auth/signup`
Register a new user.

**Request body:**
```json
{ "name": "Jane Smith", "email": "jane@example.com", "password": "secret123" }
```

**Response:**
```json
{ "token": "<jwt>", "user": { "id": "...", "name": "Jane Smith", "email": "jane@example.com" } }
```

---

#### `POST /api/auth/login`
Login with existing credentials.

**Request body:**
```json
{ "email": "jane@example.com", "password": "secret123" }
```

---

### Product Endpoints

#### `GET /api/products`
Returns all products.

#### `GET /api/products/:id`
Returns a single product by ID.

---

### Review Endpoints

#### `GET /api/reviews/product/:productId`
Returns reviews for a product, split into genuine and spam.

**Response:**
```json
{
  "genuine": [...],
  "spam": [...],
  "avgRating": "4.2",
  "totalReviews": 8
}
```

---

#### `POST /api/reviews` 🔒 (Requires JWT)
Submit a new review. ML model classifies it automatically.

**Headers:** `Authorization: Bearer <token>`

**Request body:**
```json
{ "text": "Great product, very fast delivery!", "rating": 5, "productId": "..." }
```

**Response:**
```json
{
  "review": { ..., "isSpam": false, "spamScore": 0.08 },
  "spamDetected": false,
  "message": "Review submitted successfully!"
}
```

---

#### `DELETE /api/reviews/:id` 🔒 (Requires JWT)
Delete your own review.

---

### ML Service Endpoints

#### `GET http://localhost:8000/health`
Check if ML service and model are loaded.

#### `POST http://localhost:8000/predict`
Classify a single review text.

**Request body:**
```json
{ "text": "BUY NOW!! FREE offer at www.spam.com!!" }
```

**Response:**
```json
{
  "prediction": "spam",
  "spam_probability": 0.9231,
  "genuine_probability": 0.0769
}
```

#### `POST http://localhost:8000/batch-predict`
Classify multiple reviews at once.

---

## 🤖 Machine Learning Details

### Model
- **Vectorizer:** TF-IDF (Term Frequency–Inverse Document Frequency)
  - Unigrams + bigrams (`ngram_range=(1, 2)`)
  - Top 5,000 features
  - English stop words removed
- **Classifier:** Multinomial Naive Bayes (alpha=0.5)
- **Pipeline:** sklearn `Pipeline` → easy serialization with pickle

### Training Data
- 22 spam examples (promotional, fake, link-bait language)
- 30 genuine examples (honest, balanced, natural language)
- 80/20 train/test split

### How Spam is Detected
The model looks for patterns like:
- ALL CAPS words
- Excessive punctuation (`!!!`, `???`)
- Promotional URLs and links
- Words: FREE, BUY NOW, CLICK, DISCOUNT, OFFER, WINNER, etc.
- Unnatural review patterns (too short + too enthusiastic)

---

## 🖥️ Frontend Pages

| Page | Route | Description |
|------|-------|-------------|
| Products | `/products` | Browse all products with search & filter |
| Product Detail | `/products/:id` | View product, genuine reviews, spam section |
| Cart | `/cart` | View selected products, adjust quantity, and clear the cart |
| Login | `/login` | JWT-based login form |
| Signup | `/signup` | Account registration |

---

## 📊 Review Display Logic

On the Product Detail Page:
- **Genuine reviews** → displayed prominently with stars and user info
- **Spam reviews** → collapsed in a togglable section, shown with red "🚨 SPAM" badge and spam score %
- **Average rating** → computed from genuine reviews only
- **AI badge** → shown on the review form to inform users

---

## 🗄️ Database Schemas

### User
```js
{ name: String, email: String (unique), password: String (hashed) }
```

### Product
```js
{ title, description, price, image, category }
```

### Review
```js
{ text, rating (1-5), userId (ref), productId (ref), isSpam (bool), spamScore (0-1) }
```

---

## 🔒 Security Features

- Passwords hashed with **bcrypt** (10 salt rounds)
- JWT tokens expire in **7 days**
- Protected routes require `Authorization: Bearer <token>` header
- Users can only delete **their own** reviews

---

## 🧪 Testing Spam Detection

Try these reviews to test the ML model:

**Should be SPAM:**
- `"BUY NOW!!! FREE iPhone at www.deals.com!!! LIMITED TIME!!!"`
- `"This is amazing! Visit our site for exclusive discount code SAVE50!!!"`

**Should be GENUINE:**
- `"The battery life is decent but I wish the camera was better in low light."`
- `"Solid build quality. Took a while to set up but works exactly as described."`
