import pandas as pd
import random


def predict_match(team1, team2):

    teams = pd.read_csv("data/teams.csv")

    t1 = teams[teams["name"] == team1].iloc[0]
    t2 = teams[teams["name"] == team2].iloc[0]

    score1 = t1["atk"] + t1["def"] + random.randint(-5, 5)
    score2 = t2["atk"] + t2["def"] + random.randint(-5, 5)

    probability = round(
        score1 / (score1 + score2) * 100,
        1
    )

    if score1 > score2:
        winner = team1
    elif score2 > score1:
        winner = team2
    else:
        winner = "Draw"

    return {
        "team1": team1,
        "team2": team2,
        "winner": winner,
        "probability": probability
    }