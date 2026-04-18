# ml-model/app.py
# TrustCart ML Service - Flask REST API for spam detection

import pickle
import json
import os
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# ─── Load Model ───────────────────────────────────────────────────────────────
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'spam_model.pkl')

pipeline = None

def load_model():
    global pipeline
    try:
        with open(MODEL_PATH, 'rb') as f:
            pipeline = pickle.load(f)
        print(f"✅ Model loaded from {MODEL_PATH}")
    except FileNotFoundError:
        print(f"❌ Model file not found at {MODEL_PATH}")
        print("   Please run: python train_model.py first")
        pipeline = None

load_model()

# ─── Routes ───────────────────────────────────────────────────────────────────

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        "status": "ok",
        "model_loaded": pipeline is not None,
        "service": "TrustCart ML Spam Detection"
    })


@app.route('/predict', methods=['POST'])
def predict():
    """
    POST /predict
    Body: { "text": "review text here" }
    Returns: { "prediction": "spam"|"genuine", "spam_probability": 0.95, "genuine_probability": 0.05 }
    """
    if pipeline is None:
        return jsonify({
            "error": "Model not loaded. Run python train_model.py first.",
            "prediction": "genuine",
            "spam_probability": 0.0
        }), 503

    data = request.get_json()

    if not data or 'text' not in data:
        return jsonify({"error": "Missing 'text' field in request body"}), 400

    text = str(data['text']).strip()

    if len(text) < 3:
        return jsonify({"error": "Review text too short"}), 400

    # Run prediction
    prediction = pipeline.predict([text])[0]
    probabilities = pipeline.predict_proba([text])[0]
    classes = pipeline.classes_

    # Build probability dict
    proba_dict = {cls: float(prob) for cls, prob in zip(classes, probabilities)}
    spam_prob = proba_dict.get('spam', 0.0)
    genuine_prob = proba_dict.get('genuine', 0.0)

    return jsonify({
        "prediction": prediction,           # "spam" or "genuine"
        "spam_probability": round(spam_prob, 4),
        "genuine_probability": round(genuine_prob, 4),
        "text_length": len(text),
    })


@app.route('/batch-predict', methods=['POST'])
def batch_predict():
    """
    POST /batch-predict
    Body: { "texts": ["review 1", "review 2", ...] }
    Returns: { "results": [...] }
    """
    if pipeline is None:
        return jsonify({"error": "Model not loaded"}), 503

    data = request.get_json()
    if not data or 'texts' not in data:
        return jsonify({"error": "Missing 'texts' array in request body"}), 400

    texts = data['texts']
    if not isinstance(texts, list):
        return jsonify({"error": "'texts' must be an array"}), 400

    results = []
    for text in texts:
        text = str(text).strip()
        prediction = pipeline.predict([text])[0]
        probabilities = pipeline.predict_proba([text])[0]
        classes = pipeline.classes_
        proba_dict = {cls: float(prob) for cls, prob in zip(classes, probabilities)}

        results.append({
            "text": text[:100],
            "prediction": prediction,
            "spam_probability": round(proba_dict.get('spam', 0.0), 4),
        })

    return jsonify({"results": results, "count": len(results)})


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8000))
    print(f"🚀 ML Service starting on http://localhost:{port}")
    app.run(host='0.0.0.0', port=port, debug=False)
