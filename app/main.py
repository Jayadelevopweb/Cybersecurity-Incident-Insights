from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
import os

from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_groq import ChatGroq
from langchain_classic.chains import RetrievalQA
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi import Request

# Load .env
load_dotenv()

app = FastAPI(
    title="Cybersecurity incident insights API",
    description="AI-powered Cyber Security Incident analysis system",
    version="1.0.0"
)
app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

# Request Model
class Question(BaseModel):
    question: str

# Load Embedding Model
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

# Load FAISS Vector Database
db = FAISS.load_local(
    "vectorstore",
    embeddings,
    allow_dangerous_deserialization=True
)

retriever = db.as_retriever(search_kwargs={"k": 3})
llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY")
)

qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=retriever,
    return_source_documents=True
)


@app.get("/", response_class=HTMLResponse)
def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={"request": request}
    )

@app.get("/health")
def health():
    return {
        "status": "OK"
    }


@app.post("/search")
def search(request: Question):

    docs = retriever.invoke(request.question)

    result = []

    for doc in docs:
        result.append(doc.page_content)

    return {
        "question": request.question,
        "results": result
    }


@app.post("/ask")
def ask(request: Question):

    response = qa_chain.invoke({"query": request.question})

    return {
        "question": request.question,
        "answer": response["result"]
    }