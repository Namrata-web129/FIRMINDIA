import os
import faiss
import numpy as np

from sentence_transformers import (
    SentenceTransformer
)


class FAISSIndex:

    def __init__(self):

        self.model = (
            SentenceTransformer(
                "all-MiniLM-L6-v2"
            )
        )

        self.documents = []

        self.index = None

    def load_documents(self):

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

    def build_index(self):

        texts = [

            doc["content"]

            for doc in self.documents
        ]

        embeddings = (
            self.model.encode(
                texts
            )
        )

        dimension = (
            embeddings.shape[1]
        )

        self.index = faiss.IndexFlatL2(
            dimension
        )

        self.index.add(

            np.array(
                embeddings
            ).astype(
                "float32"
            )
        )

    def search(
        self,
        query,
        top_k=3
    ):

        query_embedding = (
            self.model.encode(
                [query]
            )
        )

        distances, indices = (

            self.index.search(

                np.array(
                    query_embedding
                ).astype(
                    "float32"
                ),

                top_k
            )
        )

        results = []

        for idx in indices[0]:

            results.append(

                self.documents[idx]
            )

        return results