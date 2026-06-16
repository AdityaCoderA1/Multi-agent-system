from langchain.tools import tool
import requests
from bs4 import BeautifulSoup
from tavily import TavilyClient
import os
from dotenv import load_dotenv
from rich import print
load_dotenv()


tavily = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))

@tool
def web_search(query : str) -> str:
    """
Search the web for recent, reliable, and relevant information about a given topic.

Tasks:
1. Find high-quality sources from reputable websites.
2. Extract the most important insights and key findings.
3. Summarize the information in a clear and concise manner.
4. Return a structured response containing:
   - Title of the source
   - URL/Link
   - Brief snippet or summary
   - Key insights

Requirements:
- Prioritize recent information when available.
- Avoid duplicate sources.
- Prefer authoritative sources such as official websites, research papers, news organizations, and technical blogs.
- Include multiple sources for balanced coverage.

Output Format:
{
    "summary": "...",
    "sources": [
        {
            "title": "...",
            "link": "...",
            "snippet": "..."
        }
    ]
}
"""
    results =  tavily.search(query=query,max_results=5)

    out = []

    for result in results["results"]:
        out.append(
    f"Title: {result['title']}\n"
    f"Link: {result['url']}\n"
    f"Snippet: {result['content']}"
)
    return "\n----\n".join(out)

@tool
def scrape_url(url: str) -> str:
    """Scrape and return clean text content from a given URL for deeper reading."""
    try:
        resp = requests.get(url, timeout=8, headers={"User-Agent": "Mozilla/5.0"})
        soup = BeautifulSoup(resp.text, "html.parser")
        for tag in soup(["script", "style", "nav", "footer"]):
            tag.decompose()
        return soup.get_text(separator=" ", strip=True)[:3000]
    except Exception as e:
        return f"Could not scrape URL: {str(e)}"