import pandas as pd

from tools.data_loader import (
    load_model,
    load_master_data
)


class PredictionAgent:

    def __init__(self):

        self.model = load_model()

        self.df = load_master_data()

    def predict_state_resilience(
        self,
        state
    ):

        temp = self.df[
            self.df["state"].str.lower()
            ==
            state.lower()
        ]

        if len(temp) == 0:

            return {
                "error":
                "State not found"
            }

        row = temp.iloc[-1]

        features = pd.DataFrame({

            "total_cases":
            [row["total_cases"]],

            "unemployment_rate":
            [row["unemployment_rate"]],

            "loan_amount_cr":
            [row["loan_amount_cr"]],

            "support_per_msme":
            [row["support_per_msme"]],

            "total_msme":
            [row["total_msme"]]

        })

        prediction = self.model.predict(
            features
        )[0]

        return {

            "state":
            state.title(),

            "predicted_resilience":
            round(
                float(prediction),
                3
            ),

            "risk_level":
            (
                "High Resilience"
                if prediction > 0.7
                else
                "Moderate Resilience"
                if prediction > 0.4
                else
                "Low Resilience"
            )

        }