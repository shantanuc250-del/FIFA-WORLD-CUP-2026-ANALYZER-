import pandas as pd

def get_teams():
    df = pd.read_csv("data/teams.csv")
    return df.to_dict(orient="records")