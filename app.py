from flask import Flask, render_template, request, jsonify
import joblib
import numpy as np
import pandas as pd
import logging

app = Flask(__name__)

# Chargement des modèles
motor_model = joblib.load('models/best_motor_model.pkl')
total_model = joblib.load('models/best_total_model.pkl')
scaler = joblib.load('models/scaler.pkl')

# Configuration du logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

EXPECTED_FEATURES = [
    'age', 'Jitter(%)', 'Jitter(Abs)', 'Jitter:RAP', 'Jitter:PPQ5', 'Jitter:DDP',
    'Shimmer', 'Shimmer(dB)', 'Shimmer:APQ3', 'Shimmer:APQ5', 'Shimmer:APQ11',
    'Shimmer:DDA', 'NHR', 'HNR', 'RPDE', 'DFA', 'PPE', 'sex'
]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        prediction_type = data.pop('prediction_type', 'motor')
        
        # Vérification des features
        missing = set(EXPECTED_FEATURES) - set(data.keys())
        if missing:
            return jsonify({"error": f"Features manquantes: {missing}"}), 400
        
        # Création du DataFrame dans le bon ordre
        input_data = pd.DataFrame([data], columns=EXPECTED_FEATURES)
        
        # Séparation des features numériques (à normaliser) et catégorielles
        num_features = [f for f in EXPECTED_FEATURES if f not in ['age', 'sex']]
        cat_features = ['age', 'sex']
        
        # Normalisation seulement des features numériques
        input_data[num_features] = scaler.transform(input_data[num_features])
        
        # Prédiction
        if prediction_type == 'motor':
            prediction = motor_model.predict(input_data)[0]
            confidence = prediction * 0.1  # 10% de marge
        else:
            prediction = total_model.predict(input_data)[0]
            confidence = prediction * 0.08  # 8% de marge
        
        logger.info(f"Prédiction réussie - Type: {prediction_type}, Valeur: {prediction:.2f}")
        
        return jsonify({
            "prediction": float(prediction),
            "confidence": float(confidence)
        })
        
    except Exception as e:
        logger.error(f"Erreur de prédiction: {str(e)}", exc_info=True)
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)