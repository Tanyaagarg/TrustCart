<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:10B981,50:059669,100:047857&height=220&section=header&text=TrustCart&fontSize=75&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=AI-Powered%20Review%20Spam%20Detection%20%F0%9F%A4%96&descAlignY=58&descAlign=50" width="100%"/>

<br/>

[![React](https://img.shields.io/badge/React%2018-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)

<br/>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=18&pause=1000&color=10B981&center=true&vCenter=true&width=650&lines=AI+spam+detection+on+every+review+%F0%9F%A4%96;TF-IDF+%2B+Naive+Bayes+ML+pipeline+%F0%9F%A7%A0;Full-stack+MERN+%2B+Flask+architecture+%F0%9F%8F%97%EF%B8%8F;JWT+auth+%2B+bcrypt+security+%F0%9F%94%90;Real-time+spam+scoring+%26+classification+%E2%9A%A1" alt="Typing SVG" />
</p>

<br/>

<blockquote>
<strong>TrustCart</strong> is a full-stack e-commerce review platform where every review is automatically classified as <strong>genuine</strong> or <strong>spam</strong> in real time using a custom-trained ML model — TF-IDF vectorization + Naive Bayes, served via a Flask REST API.
</blockquote>

<br/>

</div>

---

## 🏗️ Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────────┐
│   React Frontend │────▶│  Express Backend  │────▶│  MongoDB (Mongoose) │
│   (Port 3000)    │     │   (Port 5000)     │     └─────────────────────┘
└─────────────────┘     └────────┬─────────┘
                                  │ review text
                                  ▼
                         ┌──────────────────┐
                         │   Flask ML API    │
                         │   (Port 8000)     │
                         │  TF-IDF + NB      │
                         └──────────────────┘
```

---

## 🌟 Features

<table>
  <tr>
    <td align="center" width="220">🤖<br/><strong>AI Spam Detection</strong><br/><sub>Every review auto-classified as genuine or spam with a confidence score</sub></td>
    <td align="center" width="220">🛒<br/><strong>Product Browsing</strong><br/><sub>Browse, search, and filter products with a clean UI</sub></td>
    <td align="center" width="220">⭐<br/><strong>Trusted Reviews</strong><br/><sub>Average ratings computed from genuine reviews only</sub></td>
  </tr>
  <tr>
    <td align="center" width="220">🔐<br/><strong>JWT Auth</strong><br/><sub>Secure login & signup with bcrypt password hashing</sub></td>
    <td align="center" width="220">🚨<br/><strong>Spam Badges</strong><br/><sub>Spam reviews shown in a collapsible section with % spam score</sub></td>
    <td align="center" width="220">🧪<br/><strong>Batch Prediction</strong><br/><sub>ML API supports single & batch review classification</sub></td>
  </tr>
</table>

---

## 🛠️ Tech Stack

<div align="center">

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 · React Router v6 · Axios |
| **Backend** | Node.js · Express.js · JWT · bcrypt |
| **Database** | MongoDB · Mongoose |
| **ML Model** | Python · scikit-learn (TF-IDF + Naive Bayes) |
| **ML API** | Flask REST service |
| **Auth** | JSON Web Tokens (7-day expiry) |

</div>

---

## 📁 Project Structure

```
TrustCart/
├── frontend/                 # React SPA
│   └── src/
│       ├── components/       # Navbar, ProductCard, ReviewCard, StarRating
│       ├── pages/            # ProductList, ProductDetail, Cart, Login, Signup
│       ├── context/          # AuthContext (global user state)
│       └── utils/            # api.js (axios client)
│
├── backend/                  # Express.js API
│   ├── models/               # User, Product, Review schemas
│   ├── routes/               # auth.js, products.js, reviews.js
│   ├── middleware/           # JWT auth middleware
│   └── server.js
│
├── ml-model/                 # Python ML service
│   ├── train_model.py        # Trains TF-IDF + Naive Bayes, saves .pkl
│   ├── app.py                # Flask API (/predict, /batch-predict, /health)
│   ├── spam_model.pkl        # Generated after training
│   └── requirements.txt
│
└── seed/                     # MongoDB seed data (8 dummy products)
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Python 3.9+
- MongoDB running locally on port `27017`

### Step 1 — Train the ML Model

```bash
cd ml-model
pip install -r requirements.txt
python train_model.py        # generates spam_model.pkl
python app.py                # Flask API on http://localhost:8000
```

### Step 2 — Start the Backend

```bash
cd backend
npm install
cp .env.example .env         # fill in your MONGO_URI and JWT_SECRET
npm run dev                  # Express on http://localhost:5000
```

### Step 3 — Seed the Database

```bash
cd seed
npm install
node seedProducts.js         # inserts 8 products into MongoDB
```

### Step 4 — Start the Frontend

```bash
cd frontend
npm install
npm start                    # React on http://localhost:3000
```

---

## 🤖 ML Model Details

The spam classifier is a **scikit-learn Pipeline** — easy to train, serialize, and serve:

| Component | Detail |
|-----------|--------|
| **Vectorizer** | TF-IDF · unigrams + bigrams · top 5,000 features |
| **Classifier** | Multinomial Naive Bayes (alpha=0.5) |
| **Training data** | 52 reviews (22 spam · 30 genuine) · 80/20 split |
| **Output** | `prediction`, `spam_probability`, `genuine_probability` |

**Spam signals the model detects:** ALL CAPS · excessive `!!!` · promo URLs · words like FREE, BUY NOW, CLICK HERE, DISCOUNT, WINNER.

### Test it yourself

```bash
# Should be SPAM ❌
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"text": "BUY NOW!!! FREE iPhone at www.deals.com!!! LIMITED TIME!!!"}'

# Should be GENUINE ✅
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"text": "Battery life is decent but camera struggles in low light."}'
```

---

## 🔒 Security

- Passwords hashed with **bcrypt** (10 salt rounds)
- JWT tokens expire in **7 days**
- Protected routes require `Authorization: Bearer <token>`
- Users can only delete **their own** reviews

---

## 📊 Review Display Logic

| Review Type | How it's shown |
|-------------|---------------|
| ✅ Genuine | Displayed prominently with stars and user info |
| 🚨 Spam | Collapsed section · red SPAM badge · spam score % |
| ⭐ Rating | Average computed from **genuine reviews only** |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:10B981,50:059669,100:047857&height=120&section=footer" width="100%"/>

<sub>Built with 🤖 ML + ⚡ MERN Stack</sub>

</div>
