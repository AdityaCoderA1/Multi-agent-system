import json
from agents import build_reader_agent

search_res = '''Here is a summary of today's news (October 5, 2023) from reliable sources:

### Summary:
1. **Sikkim Floods**: A devastating flood in Sikkim has left 14 people dead and over 100 missing, including army personnel. Rescue operations are ongoing.
2. **Nobel Prize in Literature**: Norwegian author Jon Fosse has been awarded the Nobel Prize in Literature for 2023.
3. **U.S. House Speaker Race**: Representatives Steve Scalise and Jim Jordan have announced their bids to replace Kevin McCarthy as Speaker of the U.S. House of Representatives.
4. **Kaiser Permanente Strike**: Thousands of Kaiser Permanente workers have gone on strike, marking one of the largest healthcare strikes in U.S. history.
5. **Simone Biles' Historic Win**: Gymnast Simone Biles has made history by w'''

agent = build_reader_agent()
try:
    print('Invoking reader agent...')
    res = agent.invoke({'messages': [('user', f"Based on search results about a 'give me todays news', Choose the most relevant URL and scrape it for deeper content. \n\nSearch Results: {search_res}")]})
    print('Success')
except Exception as e:
    print('Error:', e)
