from agents import build_search_agent, build_reader_agent, writer_chain, critic_chain
import time

def invoke_with_retry(chain, inputs, retries=3, wait=10):
    for attempt in range(retries):
        try:
            return chain.invoke(inputs)
        except Exception as e:
            if "429" in str(e) or "Connection aborted" in str(e) or "ConnectionError" in str(e):
                print(f"\n Network/Rate limit hit. Waiting {wait}s... (attempt {attempt+1}/{retries})")
                time.sleep(wait)
            else:
                raise e
    raise Exception("Max retries exceeded")


def extract_content(msg_content):
    if isinstance(msg_content, str):
        return msg_content
    elif isinstance(msg_content, list):
        return " ".join(
            block.get("text", "") for block in msg_content
            if isinstance(block, dict)
        )
    return str(msg_content)


def run_research_pipeline(topic: str) -> dict:

    state = {}

    # search agent working
    print("\n" + " ="*50)
    print("step 1 - search agent is working...")
    print("="*50)

    search_agent = build_search_agent()
    search_result = invoke_with_retry(search_agent, {
        'messages': [("user", f"Find recent, reliable and detailed information about: {topic}")]
    })
    state["search_result"] = extract_content(search_result['messages'][-1].content)

    print("\n search result: ", state["search_result"])
    time.sleep(15) # Prevent BluesMinds Rate Limit

    # reader agent working
    print("\n" + " ="*50)
    print("step 2 - reader agent is scraping top resources...")
    print("="*50)

    reader_agent = build_reader_agent()
    reader_result = invoke_with_retry(reader_agent, {
        'messages': [("user",
            f"Based on search results about a '{topic}', "
            f"Choose the most relevant URL and scrape it for deeper content. \n\n"
            f"Search Results: {state['search_result']}"
        )]
    })

    state['scraped_content'] = extract_content(reader_result['messages'][-1].content)

    print("\n scraped content: ", state["scraped_content"])
    time.sleep(15) # Prevent BluesMinds Rate Limit

    # step 3 - writer
    print("\n" + " ="*50)
    print("writer agent is writing a research report...")
    print("="*50)

    research_combined = (
        f"SEARCH RESULTS: {state['search_result']}\n\n"
        f"DETAILED SCRAPED CONTENT: {state['scraped_content']}"
    )

    state["report"] = invoke_with_retry(writer_chain, {
        "topic": topic,
        "research": research_combined
    })

    print("\n research report: ", state["report"])
    time.sleep(15) # Prevent BluesMinds Rate Limit

    # step 4 - critic
    print("\n" + " ="*50)
    print("critic agent is reviewing the report...")
    print("="*50)

    state["critic_feedback"] = invoke_with_retry(critic_chain, {
        "topic": topic,
        "report": state["report"]
    })

    print("\n critic report: \n", state["critic_feedback"])

    return state


if __name__ == "__main__":
    topic = input("\n Enter a research topic : ")
    run_research_pipeline(topic)