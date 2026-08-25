import pandas as pd


def get_worldcup_center():

    matches = pd.read_csv("data/worldcup_matches.csv")

    previous = None
    current = None
    upcoming = None

    finished = matches[matches["status"].isin(["FT", "PEN"])]

    if not finished.empty:
        row = finished.iloc[-1]

        previous = {
            "home": row["home"],
            "away": row["away"],
            "home_score": row["home_score"],
            "away_score": row["away_score"],
            "stage": row["stage"],
            "date": row["date"],
            "status": row["status"]
        }

    live = matches[matches["status"] == "LIVE"]

    if not live.empty:

        row = live.iloc[0]

        current = {
            "home": row["home"],
            "away": row["away"],
            "home_score": row["home_score"],
            "away_score": row["away_score"],
            "stage": row["stage"],
            "date": row["date"],
            "status": row["status"]
        }

    upcoming_matches = matches[matches["status"] == "UPCOMING"]

    if not upcoming_matches.empty:

        row = upcoming_matches.iloc[0]

        upcoming = {
            "home": row["home"],
            "away": row["away"],
            "stage": row["stage"],
            "date": row["date"],
            "status": row["status"]
        }

    return {
        "previous": previous,
        "current": current,
        "next": upcoming
    }