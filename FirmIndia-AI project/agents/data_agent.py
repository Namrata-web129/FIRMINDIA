from tools.data_loader import load_master_data


class DataAgent:

    def __init__(self):
        self.df = load_master_data()

    def get_most_resilient_state(self):

        result = (
            self.df.groupby("state")["resilience_score"]
            .mean()
            .sort_values(ascending=False)
        )

        return result.head(5)

    def get_least_resilient_state(self):

        result = (
            self.df.groupby("state")["resilience_score"]
            .mean()
            .sort_values()
        )

        return result.head(5)

    def state_summary(self, state_name):

        temp = self.df[
            self.df["state"].str.lower()
            == state_name.lower()
        ]

        if len(temp) == 0:
            return "State not found"

        return {

            "state":
            state_name,

            "avg_resilience":
            float(
                round(
                    temp["resilience_score"].mean(),
                    3
                )
            ),

            "avg_unemployment":
            float(
                round(
                    temp["unemployment_rate"].mean(),
                    2
                )
            ),

            "total_cases":
            int(
                temp["total_cases"].max()
            ),

            "loan_support":
            float(
                round(
                    temp["loan_amount_cr"].mean(),
                    2
                )
            )
        }