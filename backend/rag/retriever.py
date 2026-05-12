from langchain_community.vectorstores import FAISS
import os

VECTOR_DB_PATH = "backend/data/faiss_index"

def create_vector_db(chunks, embeddings_model):
    vector_db = FAISS.from_documents(chunks, embeddings_model)
    vector_db.save_local(VECTOR_DB_PATH)
    return vector_db

def load_vector_db(embeddings_model):
    if os.path.exists(VECTOR_DB_PATH):
        return FAISS.load_local(VECTOR_DB_PATH, embeddings_model, allow_dangerous_deserialization=True)
    return None

def get_retriever(vector_db, k=5):
    return vector_db.as_retriever(search_kwargs={"k": k})
