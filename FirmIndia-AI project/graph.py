from agents.research_agent import ResearchAgent
from agents.advisor_agent_v2 import AdvisorAgentV2


class GraphManager:

    def __init__(self):

        self.research_agent = ResearchAgent()

        self.advisor = AdvisorAgentV2()

    def run(
        self,
        question
    ):

        result = (

            self.research_agent
            .answer_question(
                question
            )
        )

        report = (

            self.advisor
            .create_summary(
                result
            )
        )

        return report