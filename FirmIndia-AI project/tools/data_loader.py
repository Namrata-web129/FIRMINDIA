import pandas as pd
import joblib


def load_master_data():

    return pd.read_csv(
        "dataset/master_df.csv"
    )


def load_trade_data():

    return pd.read_csv(
        "dataset/COVID_Trade_Final_Dataset.csv"
    )


def load_trade_summary():

    df = pd.read_csv(
        "dataset/COVID_Trade_Final_Dataset.csv"
    )

    return df


def load_rbi_data():

    return pd.read_csv(
        "dataset/rbi_df.csv"
    )


def load_model():

    return joblib.load(
        "resilience_model_final.pkl"
    )


def load_state_summary(
    state_name
):

    df = load_master_data()

    temp = df[
        df["state"].str.lower()
        ==
        state_name.lower()
    ]

    if len(temp) == 0:

        return None

    return {

        "state":
        state_name.title(),

        "avg_resilience":
        float(
            round(
                temp[
                    "resilience_score"
                ].mean(),
                3
            )
        ),

        "avg_unemployment":
        float(
            round(
                temp[
                    "unemployment_rate"
                ].mean(),
                2
            )
        ),

        "total_cases":
        int(
            temp[
                "total_cases"
            ].max()
        ),

        "loan_support":
        float(
            round(
                temp[
                    "loan_amount_cr"
                ].mean(),
                2
            )
        )
    }