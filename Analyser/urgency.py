# urgency.py
URGENT_KEYWORDS = [
    "urgent", "immediately", "asap", "danger", "dangerous", "emergency", "life", 
    "injury", "fire", "collapse", "accident", "hospital", "bleeding", "electric shock"
]

def detect_urgency(text: str) -> str:
    text_lower = text.lower()
    for kw in URGENT_KEYWORDS:
        if kw in text_lower:
            return "Urgent"
    # Basic heuristic: very short text likely not urgent; but length alone isn't reliable
    return "Normal"
