import pandas as pd

def get_scorers():
    df = pd.read_csv("data/scorers.csv")
    return df.to_dict(orient="records")
