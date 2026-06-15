from tools.data_loader import (
    load_trade_data,
    load_trade_summary
)


class SupplyChainAgent:

    def __init__(self):

        self.trade_df = load_trade_data()

        self.trade_summary = load_trade_summary()

    def highest_risk_country(self):

        result = (
            self.trade_summary
            .groupby("Country")["Covid_Exposure"]
            .mean()
            .sort_values(ascending=False)
        )

        return result

    def country_summary(self, country_name):

        aliases = {
            "china": "CHINA P RP",
            "usa": "U S A",
            "uae": "U ARAB EMTS"
        }

        if country_name.lower() in aliases:
            country_name = aliases[
                country_name.lower()
            ]

        temp = self.trade_summary[
            self.trade_summary["Country"]
            .str.lower()
            ==
            country_name.lower()
        ]

        if len(temp) == 0:
            return "Country not found"

        return {

            "country":
            country_name,

            "avg_trade_value":
            float(
                round(
                    temp["Trade_Value_USD_Mn"].mean(),
                    2
                )
            ),

            "avg_supply_shock":
            float(
                round(
                    temp["Supply_Shock"].mean(),
                    2
                )
            ),

            "avg_covid_exposure":
            float(
                round(
                    temp["Covid_Exposure"].mean(),
                    2
                )
            )
        }

    def most_vulnerable_products(self):

        result = (
            self.trade_df
            .groupby("HS Code")["Covid_Exposure"]
            .mean()
            .sort_values(ascending=False)
        )

        return result.head(5)

    def china_shock_simulation(
        self,
        reduction_percent=20
    ):

        china = self.trade_summary[
            self.trade_summary["Country"]
            == "CHINA P RP"
        ]

        if len(china) == 0:

            return {

                "country":
                "CHINA P RP",

                "error":
                "China data not found"
            }

        total_imports = china[
            "Trade_Value_USD_Mn"
        ].sum()

        expected_loss = (
            total_imports
            *
            reduction_percent
            / 100
        )

        avg_exposure = china[
            "Covid_Exposure"
        ].mean()

        q25 = self.trade_summary[
            "Covid_Exposure"
        ].quantile(0.25)

        q75 = self.trade_summary[
            "Covid_Exposure"
        ].quantile(0.75)

        if avg_exposure >= q75:
            risk = "High"

        elif avg_exposure >= q25:
            risk = "Moderate"

        else:
            risk = "Low"

        return {

            "country":
            "CHINA P RP",

            "reduction_percent":
            reduction_percent,

            "estimated_import_loss":
            float(
                round(
                    expected_loss,
                    2
                )
            ),

            "avg_covid_exposure":
            float(
                round(
                    avg_exposure,
                    2
                )
            ),

            "risk_level":
            risk,

            "q25_exposure":
            float(
                round(
                    q25,
                    2
                )
            ),

            "q75_exposure":
            float(
                round(
                    q75,
                    2
                )
            )
        }