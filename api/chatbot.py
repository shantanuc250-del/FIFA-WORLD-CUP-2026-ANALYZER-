import os

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def ask_ai(question):
    prompt = f"""
You are an AI assistant for a FIFA World Cup Analyzer.

Answer only questions related to:
- FIFA World Cup
- Football history
- Players
- Teams
- Tournaments

Question:
{question}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
    )

    return response.text