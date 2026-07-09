import pandas as pd
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings

CSV_PATH = "data/incidents.csv"
VECTOR_PATH = "vectorstore"


def build_vectorstore():

    # Read CSV
    df = pd.read_csv(CSV_PATH)

    # Convert each row into text
    documents = []

    for _, row in df.iterrows():
        text = f"""
Incident ID: {row['Incident_ID']}
Date: {row['Date']}
Attack Type: {row['Attack_Type']}
Severity: {row['Severity']}
Source IP: {row['Source_IP']}
Status: {row['Status']}
Description: {row['Description']}
"""
        documents.append(Document(page_content=text))

    # Split text into chunks
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50
    )

    docs = splitter.split_documents(documents)

    # Embedding Model
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    # Create FAISS Vector Store
    db = FAISS.from_documents(docs, embeddings)

    # Save Vector Store
    db.save_local(VECTOR_PATH)

    print("✅ Incident Vector Store Created Successfully!")


if __name__ == "__main__":
    build_vectorstore()