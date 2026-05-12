from langchain_huggingface import HuggingFaceEndpoint
import os
from dotenv import load_dotenv

load_dotenv()

def get_llm(model="mistralai/Mistral-7B-Instruct-v0.3"):
    api_token = os.getenv("HUGGINGFACEHUB_API_TOKEN")
    if not api_token:
        raise ValueError("HUGGINGFACEHUB_API_TOKEN not found in environment variables")
    
    return HuggingFaceEndpoint(
        repo_id=model,
        huggingfacehub_api_token=api_token,
        temperature=0.1,
        max_new_tokens=512
    )
