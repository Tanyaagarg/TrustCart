# ml-model/train_model.py
# TrustCart Spam Detection Model
# Uses TF-IDF vectorizer + Naive Bayes classifier

import pickle
import json
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score

# ─── Training Dataset ─────────────────────────────────────────────────────────
# Format: (review_text, label)  label = "spam" | "genuine"
training_data = [
    # ── SPAM reviews ──────────────────────────────────────────────────────────
    ("BUY NOW!!! CLICK LINK FOR FREE IPHONE!!! LIMITED OFFER!!!", "spam"),
    ("This product changed my life. Buy it now at www.fakeshop.com for 90% off!", "spam"),
    ("FREE FREE FREE!!!! Visit our website for amazing deals http://scam.com", "spam"),
    ("BEST PRODUCT EVER!!! 5 STARS!!! EVERYONE MUST BUY!!!!", "spam"),
    ("I was paid to write this review. Best product in the world!!!", "spam"),
    ("Click here for discount coupon code SPAM123 visit mysite.xyz now", "spam"),
    ("Amazing product!! Make money fast!! Visit our site!! Limited time!!", "spam"),
    ("This is an advertisement. Not a real review. Buy this product!!", "spam"),
    ("WINNER WINNER WINNER visit our website to claim your prize now", "spam"),
    ("Totally worth every penny. Also check out our other products at xyz.com", "spam"),
    ("Buy 3 get 5 free! Only at our store! Click now for exclusive deal!!", "spam"),
    ("I love this product. Check out my affiliate link for 50% discount promo", "spam"),
    ("Great product, contact us at spam@email.com for more fake deals!!!", "spam"),
    ("This product is amazing!!!!! Visit affiliate link below for promo code", "spam"),
    ("Not a real product. This is a fake review for money!!!! Buy now!!!", "spam"),
    ("HURRY HURRY HURRY!! LIMITED STOCK!! BUY NOW!! CLICK LINK!!", "spam"),
    ("Win an iPhone! Just visit our promotional website and enter your details", "spam"),
    ("This review is sponsored. Visit our website for free products today!!", "spam"),
    ("Earn money from home! This product helped me make $5000 per month!!!", "spam"),
    ("Click here now for exclusive deal. Best product ever. Don't miss out!!!", "spam"),
    ("Fake review written by company. Everyone should buy this!!! Amazing!!!", "spam"),
    ("DISCOUNT CODE: SPAM50 at checkout!!! Visit our website for more!!!", "spam"),

    # ── GENUINE reviews ───────────────────────────────────────────────────────
    ("The battery life is decent but the camera quality could be better.", "genuine"),
    ("Solid product overall. Setup was straightforward and it works as described.", "genuine"),
    ("I've had this for three months now and it's holding up well. Happy with my purchase.", "genuine"),
    ("The build quality feels premium. A bit pricey but worth it in my opinion.", "genuine"),
    ("Disappointed with the packaging. Product itself works fine though.", "genuine"),
    ("Excellent performance for the price. Would recommend to anyone looking for value.", "genuine"),
    ("The size is slightly smaller than what photos suggest. Otherwise a good product.", "genuine"),
    ("My second purchase from this brand. Consistent quality as always.", "genuine"),
    ("Fast delivery and well packed. The product matches the description perfectly.", "genuine"),
    ("Works great so far. A few minor issues with the software but nothing major.", "genuine"),
    ("Good quality but took 3 weeks to arrive. Customer service was helpful though.", "genuine"),
    ("Exactly what I needed. Simple to use and intuitive design.", "genuine"),
    ("The noise cancellation is impressive. Audio quality is also excellent.", "genuine"),
    ("Returned it after a week because it did not meet my expectations.", "genuine"),
    ("Very comfortable to wear for long hours. Perfect for my work setup.", "genuine"),
    ("The product works as advertised. Battery charges quickly.", "genuine"),
    ("Display is sharp and vibrant. The speakers could be louder though.", "genuine"),
    ("Great for the price range. Do not expect flagship performance.", "genuine"),
    ("Installation was a bit tricky but the end result is great.", "genuine"),
    ("Lightweight and portable. Fits perfectly in my backpack.", "genuine"),
    ("Stopped working after two months. Had to contact support for replacement.", "genuine"),
    ("Highly recommend this to anyone who does a lot of outdoor activities.", "genuine"),
    ("The app connectivity has some bugs but overall the device is reliable.", "genuine"),
    ("Good product but the manual instructions are not very clear.", "genuine"),
    ("Solid build, feels durable. The design is clean and modern.", "genuine"),
    ("Performance is better than expected. Very satisfied with this purchase.", "genuine"),
    ("Had some issues initially but firmware update resolved everything.", "genuine"),
    ("Value for money is excellent. Does everything I need it to do.", "genuine"),
    ("Screen resolution is crisp. Keyboard feels a bit mushy though.", "genuine"),
    ("Perfect gift. My son loves it and uses it every day.", "genuine"),
]

# ─── Prepare Data ─────────────────────────────────────────────────────────────
texts = [item[0] for item in training_data]
labels = [item[1] for item in training_data]

# Train/test split
X_train, X_test, y_train, y_test = train_test_split(
    texts, labels, test_size=0.2, random_state=42, stratify=labels
)

# ─── Build Pipeline ───────────────────────────────────────────────────────────
# TF-IDF + Naive Bayes pipeline
pipeline = Pipeline([
    ('tfidf', TfidfVectorizer(
        ngram_range=(1, 2),       # Unigrams + bigrams
        max_features=5000,        # Top 5000 features
        stop_words='english',     # Remove common English words
        lowercase=True,
        min_df=1,
    )),
    ('classifier', MultinomialNB(alpha=0.5)),  # Laplace smoothing
])

# ─── Train ────────────────────────────────────────────────────────────────────
pipeline.fit(X_train, y_train)

# ─── Evaluate ─────────────────────────────────────────────────────────────────
y_pred = pipeline.predict(X_test)
print("=" * 50)
print("TrustCart Spam Detection Model")
print("=" * 50)
print(f"\nAccuracy: {accuracy_score(y_test, y_pred) * 100:.1f}%\n")
print("Classification Report:")
print(classification_report(y_test, y_pred))

# ─── Test Predictions ─────────────────────────────────────────────────────────
test_reviews = [
    "This product is great. Solid build quality and works as expected.",
    "BUY NOW!!! Click link for FREE products!!! Limited time offer!!!",
    "The battery drains faster than I expected but overall it works fine.",
    "Visit our website for exclusive discount code SAVE50 today only!!!",
]

print("Sample Predictions:")
print("-" * 50)
for review in test_reviews:
    pred = pipeline.predict([review])[0]
    proba = pipeline.predict_proba([review])[0]
    classes = pipeline.classes_
    spam_idx = list(classes).index('spam')
    spam_prob = proba[spam_idx]
    print(f"Text: {review[:60]}...")
    print(f"  -> Prediction: {pred.upper()} (spam probability: {spam_prob:.2f})\n")

# ─── Save Model ───────────────────────────────────────────────────────────────
MODEL_PATH = 'spam_model.pkl'
with open(MODEL_PATH, 'wb') as f:
    pickle.dump(pipeline, f)

print(f"[Done] Model saved to {MODEL_PATH}")

# Save class labels for reference
metadata = {
    "classes": list(pipeline.classes_),
    "model_type": "TF-IDF + Naive Bayes",
    "features": "ngram(1,2), max_features=5000",
    "training_samples": len(X_train),
}
with open('model_metadata.json', 'w') as f:
    json.dump(metadata, f, indent=2)
print("[Done] Metadata saved to model_metadata.json")
