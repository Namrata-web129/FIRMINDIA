import streamlit as st

from graph import GraphManager


graph = GraphManager()


st.set_page_config(

    page_title="FirmIndia AI",

    page_icon="📊",

    layout="wide"
)


st.title(
    "📊 FirmIndia AI"
)

st.subheader(
    "Economic Resilience Decision Support Platform"
)


question = st.text_input(

    "Ask a question:"
)


if st.button(
    "Generate Report"
):

    if question.strip() == "":

        st.warning(
            "Please enter a question."
        )

    else:

        with st.spinner(
            "Analyzing..."
        ):

            report = graph.run(
                question
            )

        st.text(
            report
        )