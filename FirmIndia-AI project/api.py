from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agents.research_agent import ResearchAgent
import uvicorn

app = FastAPI(title="FirmIndia AI API")

# Allow CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize the research agent once
research_agent = ResearchAgent()

class QuestionRequest(BaseModel):
    question: str

@app.get("/")
async def root():
    return {
        "message": "FirmIndia AI API is running!",
        "endpoints": {
            "health": "/api/health",
            "generate": "/api/generate (POST)"
        },
        "note": "This is the backend API. Please use the frontend at http://localhost:3000 to interact with the AI."
    }

@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/generate")
async def generate_report(request: QuestionRequest):
    try:
        # Use ResearchAgent's answer_question to get the structured result
        # This matches the frontend's expected AgentResult shape
        result = research_agent.answer_question(request.question)
        return result
    except Exception as e:
        print(f"Error generating report: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
