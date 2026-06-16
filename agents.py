from langgraph.prebuilt import create_react_agent  # ✅ correct import
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from tools import web_search, scrape_url
from dotenv import load_dotenv
import os

load_dotenv()


llm = ChatOpenAI(
    model="gpt-4o",
    temperature=0,
    max_tokens=2000,
    api_key=os.getenv("BLUESMINDS_API_KEY"),
    base_url=os.getenv("BLUESMINDS_BASE_URL")
)

# 1st agent
def build_search_agent():
    return create_react_agent(
        model=llm,
        tools=[web_search],
    )

# 2nd agent
def build_reader_agent():
    return create_react_agent(
        model=llm,
        tools=[scrape_url],
    )


# writer chain
writer_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an expert research writer. Write clear, structured and insightful reports. "
               "Your task is to synthesize the insights from the search results and the content scraped "
               "from URLs into a clear, concise, and well-structured report. The report should include "
               "an introduction, key findings, and a conclusion. Make sure to highlight any important "
               "insights or trends that emerge from the data."),
    ("human", """Write a detailed research report based on the topic below:
     Topic: {topic}

     Research Gathered:
        {research}

     Structure the report as:
     - Introduction
     - Key Findings
     - Conclusion
     - Sources (list all URLs found in the research)
     
     Be detailed, factual and professional."""),
])

writer_chain = writer_prompt | llm | StrOutputParser()


# critic chain
critic_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a sharp and constructive critic. Be honest and specific."),
    ("human", """Critique the following research report based on the topic below:
     Topic: {topic}
     Report: {report}

     Respond in this exact format:

     Score: X/10

     Strengths:
     - ...
     - ...

     Areas to Improve:
     - ...
     - ...

     One line verdict:
     """),
])

critic_chain = critic_prompt | llm | StrOutputParser()