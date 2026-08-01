# Parkinson IA Regression

Application web Flask pour estimer des scores UPDRS a partir de caracteristiques vocales. Le projet expose une interface utilisateur en francais et un endpoint JSON de prediction utilise par le formulaire du site.

## Fonctionnalites

- Interface web avec un formulaire de prediction.
- Deux modes de prediction: Motor UPDRS et Total UPDRS.
- Chargement de modeles serialises depuis le dossier `models/`.
- Normalisation des donnees numeriques avant inference.
- Retours JSON avec la prediction et une estimation de confiance.

## Architecture

- Backend: Flask.
- Donnees: `pandas`, `numpy`.
- Chargement des artefacts: `joblib`.
- Modelisation: `scikit-learn`.
- Frontend: HTML, CSS et JavaScript statiques.

## Prerequis

- Python 3.10 ou plus recent recommande.
- Les fichiers de modele doivent etre presents dans `models/`:
  - `best_motor_model.pkl`
  - `best_total_model.pkl`
  - `scaler.pkl`

## Installation

1. Creer et activer un environnement virtuel si besoin.
2. Installer les dependances:

```bash
pip install -r requirements.txt
```

Si la commande `python` n'est pas disponible sur ton systeme, utilise `python3` pour lancer l'application.

## Lancer le projet

```bash
python app.py
```

Si necessaire:

```bash
python3 app.py
```

Ensuite, ouvrir l'application dans le navigateur a l'adresse:

```text
http://127.0.0.1:5000
```

## Endpoint de prediction

### `POST /predict`

Le endpoint attend un JSON contenant les champs suivants:

- `prediction_type` avec la valeur `motor` ou `total`
- `age`
- `Jitter(%)`
- `Jitter(Abs)`
- `Jitter:RAP`
- `Jitter:PPQ5`
- `Jitter:DDP`
- `Shimmer`
- `Shimmer(dB)`
- `Shimmer:APQ3`
- `Shimmer:APQ5`
- `Shimmer:APQ11`
- `Shimmer:DDA`
- `NHR`
- `HNR`
- `RPDE`
- `DFA`
- `PPE`
- `sex`

Exemple de requete:

```bash
curl -X POST http://127.0.0.1:5000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "prediction_type": "motor",
    "age": 65,
    "Jitter(%)": 0.0035,
    "Jitter(Abs)": 0.000025,
    "Jitter:RAP": 0.0018,
    "Jitter:PPQ5": 0.0016,
    "Jitter:DDP": 0.0054,
    "Shimmer": 0.018,
    "Shimmer(dB)": 0.165,
    "Shimmer:APQ3": 0.0085,
    "Shimmer:APQ5": 0.0092,
    "Shimmer:APQ11": 0.014,
    "Shimmer:DDA": 0.010,
    "NHR": 0.012,
    "HNR": 22.5,
    "RPDE": 0.48,
    "DFA": 0.72,
    "PPE": 0.18,
    "sex": 1
  }'
```

Exemple de reponse:

```json
{
  "prediction": 22.74,
  "confidence": 2.27
}
```

## Structure du projet

```text
REGRESSION/
├── app.py
├── requirements.txt
├── models/
├── static/
│   ├── css/
│   ├── images/
│   └── js/
└── templates/
    └── index.html
```

## Notes techniques

- Le frontend envoie les donnees au format JSON vers `/predict`.
- Les features numeriques sont normalisees avec le scaler charge depuis `models/scaler.pkl`.
- Les fichiers HTML utilisent aussi des ressources CDN pour les icones et le slider hero.

## A faire

- Ajouter des tests d'API.
- Documenter l'origine et le format des modeles si tu veux republier le projet.