from app.models.alert import AlertSeverity

KEYWORD_WEIGHTS = {
    "ransomware": 40,
    "exfiltration": 35,
    "credential dump": 45,
    "privilege escalation": 30,
    "malware": 25,
    "lateral movement": 25,
    "brute force": 20,
    "phishing": 18,
    "suspicious": 10,
}


def calculate_risk_score(text: str, indicator_count: int) -> int:
    normalized = text.lower()
    keyword_score = sum(
        weight for keyword, weight in KEYWORD_WEIGHTS.items() if keyword in normalized
    )
    indicator_score = min(indicator_count * 4, 20)
    return min(100, 15 + keyword_score + indicator_score)


def severity_from_score(score: int) -> AlertSeverity:
    if score >= 85:
        return AlertSeverity.CRITICAL
    if score >= 65:
        return AlertSeverity.HIGH
    if score >= 35:
        return AlertSeverity.MEDIUM
    return AlertSeverity.LOW
