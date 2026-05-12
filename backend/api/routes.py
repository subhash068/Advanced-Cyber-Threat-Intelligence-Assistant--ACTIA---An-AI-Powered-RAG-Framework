from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
import os
from rag.loader import load_pdf
from rag.chunker import chunk_documents
from rag.embeddings import get_embeddings_model
from rag.retriever import create_vector_db, load_vector_db, get_retriever
from rag.llm import get_llm
from rag.prompts import get_threat_prompt
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

router = APIRouter()

UPLOAD_DIR = "backend/data/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Initialize models globally for reuse
embeddings_model = get_embeddings_model()
vector_db = load_vector_db(embeddings_model)

@router.post("/upload")
async def upload_files(files: List[UploadFile] = File(...)):
    global vector_db
    uploaded_files = []
    all_docs = []
    
    for file in files:
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_path, "wb") as f:
            f.write(await file.read())
        uploaded_files.append(file.filename)
        
        # Load and process the file
        docs = load_pdf(file_path)
        all_docs.extend(docs)
    
    if all_docs:
        chunks = chunk_documents(all_docs)
        vector_db = create_vector_db(chunks, embeddings_model)
    
    return {"message": "Files uploaded and indexed successfully", "files": uploaded_files}

@router.post("/ask")
async def ask_question(question: str):
    global vector_db
    if not vector_db:
        # Try loading if it exists on disk
        vector_db = load_vector_db(embeddings_model)
        if not vector_db:
            raise HTTPException(status_code=400, detail="No documents indexed. Please upload reports first.")
    
    llm = get_llm()
    prompt = get_threat_prompt()
    retriever = get_retriever(vector_db)
    
    def format_docs(docs):
        return "\n\n".join(doc.page_content for doc in docs)

    rag_chain = (
        {"context": retriever | format_docs, "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )
    
    response = rag_chain.invoke(question)
    
    return {
        "answer": response,
        "sources": [doc.metadata.get("source") for doc in retriever.get_relevant_documents(question)]
    }
