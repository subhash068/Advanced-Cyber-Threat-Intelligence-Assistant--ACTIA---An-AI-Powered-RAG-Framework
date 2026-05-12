from langchain_community.document_loaders import PyPDFLoader
import os

def load_pdf(file_path: str):
    loader = PyPDFLoader(file_path)
    return loader.load()

def load_directory(directory_path: str):
    documents = []
    for filename in os.listdir(directory_path):
        if filename.endswith(".pdf"):
            documents.extend(load_pdf(os.path.join(directory_path, filename)))
    return documents
