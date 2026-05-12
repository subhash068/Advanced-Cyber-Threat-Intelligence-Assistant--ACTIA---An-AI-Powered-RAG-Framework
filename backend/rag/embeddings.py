from langchain_huggingface import HuggingFaceEmbeddings

def get_embeddings_model(model_name="BAAI/bge-small-en-v1.5"):
    encode_kwargs = {'normalize_embeddings': True}
    return HuggingFaceEmbeddings(model_name=model_name, encode_kwargs=encode_kwargs)
