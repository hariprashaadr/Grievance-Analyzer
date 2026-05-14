import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
import joblib

# ===== SAMPLE TRAINING DATA =====
# Replace this with your actual grievance dataset
data = {
    "text": [
        "The canteen food quality is poor",
        "The classroom projector is not working",
        "Salary not credited on time",
        "Water leakage in hostel bathroom",
        "Network issue in computer lab"
    ],
    "department": [
        "Facilities",
        "Technical",
        "Accounts",
        "Maintenance",
        "IT"
    ]
}
df = pd.DataFrame(data)

# ===== CREATE TF-IDF + CLASSIFIER PIPELINE =====
pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(stop_words="english")),
    ("clf", MultinomialNB())
])

# ===== TRAIN =====
pipeline.fit(df["text"], df["department"])

# ===== SAVE =====
joblib.dump(pipeline, "models/dept_pipeline.pkl")
print("✅ Model trained and saved to models/dept_pipeline.pkl")
