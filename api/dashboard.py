import pandas as pd

def get_dashboard():
    tournaments = pd.read_csv("data/worldcups.csv")
    teams = pd.read_csv("data/teams.csv")
    matches = pd.read_csv("data/matches.csv")

    return {
        "tournaments": len(tournaments),
        "matches": len(matches),
        "goals": int(matches["home_goals"].sum() + matches["away_goals"].sum()),
        "nations": len(teams)
    }