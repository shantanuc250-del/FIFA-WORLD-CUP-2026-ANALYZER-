import os
import requests
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("FOOTBALL_API_KEY")

URL = "https://v3.football.api-sports.io/fixtures"

HEADERS = {
    "x-apisports-key": API_KEY
}


def live_matches():

    today = datetime.now().strftime("%Y-%m-%d")

    params = {
        "date": today
    }

    response = requests.get(
        URL,
        headers=HEADERS,
        params=params
    )

    if response.status_code != 200:
        return {
            "status": "error",
            "matches": []
        }

    data = response.json()

    matches = []

    for match in data["response"]:

        matches.append({
            "home": match["teams"]["home"]["name"],
            "away": match["teams"]["away"]["name"],
            "home_score": match["goals"]["home"],
            "away_score": match["goals"]["away"],
            "status": match["fixture"]["status"]["short"],
            "time": match["fixture"]["status"]["elapsed"]
        })

    return {
        "status": "success",
        "matches": matches
    }