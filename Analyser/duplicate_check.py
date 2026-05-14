# duplicate_check.py
import pandas as pd
from difflib import SequenceMatcher

GRIEVANCE_CSV = "grievances.csv"

def similarity(a: str, b: str) -> float:
    return SequenceMatcher(None, a, b).ratio()

def is_duplicate(text: str, threshold: float = 0.75) -> (bool, dict):
    """
    Checks if a similar grievance exists already.
    Returns (is_dup, info) where info has matched_text and score if found.
    """
    try:
        df = pd.read_csv(GRIEVANCE_CSV)
    except FileNotFoundError:
        return False, {}
    if df.empty:
        return False, {}
    text = text.lower()
    best_score = 0.0
    best_row = None
    for _, row in df.iterrows():
        existing = str(row.get('text', "")).lower()
        score = similarity(text, existing)
        if score > best_score:
            best_score = score
            best_row = row
    if best_score >= threshold:
        return True, {"matched_text": best_row.get('text', ''), "score": float(best_score)}
    return False, {}

