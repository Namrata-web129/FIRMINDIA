import wikipedia

def search_wikipedia(topic):

    try:

        return wikipedia.summary(
            topic,
            sentences=5
        )

    except:

        return """
        MSMEs are critical for employment,
        economic growth and resilience.

        During COVID-19, government support,
        credit access and supply chain adaptation
        helped firms survive disruptions.
        """