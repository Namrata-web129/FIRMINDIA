import os


class KnowledgeBase:

    def __init__(self):

        self.documents = []

        folder = "knowledge_base"

        for file in os.listdir(folder):

            if file.endswith(".txt"):

                path = os.path.join(
                    folder,
                    file
                )

                with open(
                    path,
                    "r",
                    encoding="utf-8"
                ) as f:

                    text = f.read()

                    self.documents.append({

                        "source":
                        file,

                        "content":
                        text
                    })

    def search(
        self,
        query
    ):

        query = query.lower()

        results = []

        for doc in self.documents:

            if query in doc[
                "content"
            ].lower():

                results.append(doc)

        return results

    def get_all_documents(self):

        return self.documents