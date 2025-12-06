import os
from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel
import openai
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from typing import List

load_dotenv()
OPENAI_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_KEY:
    raise RuntimeError("Set OPENAI_API_KEY in .env")

openai.api_key = OPENAI_KEY

app = FastAPI(title="MediBot API")

# Allow frontend localhost during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatReq(BaseModel):
    message: str
    language: str = "en"

class SummarizeReq(BaseModel):
    text: str
    target: str = "patient"

class SymptomsReq(BaseModel):
    symptoms: List[str]
    age: int = 25
    chronic_conditions: List[str] = []

SYSTEM_SAFE_PROMPT = (
    "You are MediBot, an educational medical assistant. "
    "You must NOT provide prescriptions, diagnosis, or emergency instructions. "
    "Give general educational information, clarify uncertainty, and always advise the user to consult a qualified healthcare professional when appropriate."
)

def call_openai_chat(system_prompt: str, user_prompt: str, max_tokens=500):
    try:
        resp = openai.ChatCompletion.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            max_tokens=max_tokens,
            temperature=0.2,
        )
        return resp["choices"][0]["message"]["content"].strip()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/chat")
async def chat(req: ChatReq):
    if not req.message or len(req.message.strip()) < 3:
        raise HTTPException(status_code=400, detail="Message too short.")
    user_msg = f"Language: {req.language}\n\nQuestion: {req.message}\n\nAnswer concisely and safely for a non-expert."
    answer = call_openai_chat(SYSTEM_SAFE_PROMPT, user_msg)
    return {"reply": answer}

@app.post("/summarize")
async def summarize(req: SummarizeReq):
    if not req.text or len(req.text) < 20:
        raise HTTPException(status_code=400, detail="Text too short to summarize.")
    prompt = (
        f"Summarize the following medical report for a {req.target} in simple bullet points. "
        "Highlight key findings, suggested next steps, and any red flags that should prompt urgent care. "
        f"Report:\n\n{req.text}"
    )
    summary = call_openai_chat(SYSTEM_SAFE_PROMPT, prompt)
    return {"summary": summary}

@app.post("/symptoms")
async def symptoms(req: SymptomsReq):
    if not req.symptoms:
        raise HTTPException(status_code=400, detail="Provide at least one symptom.")
    prompt = (
        f"User age: {req.age}. Chronic: {', '.join(req.chronic_conditions) if req.chronic_conditions else 'none'}.\n"
        f"Symptoms: {', '.join(req.symptoms)}.\n\n"
        "Provide a short list of plausible causes (educational), basic non-prescriptive advice (hydration, rest, see doctor), and red flags that require immediate medical attention. "
        "Be cautious and do NOT provide prescriptions or drug dosages."
    )
    result = call_openai_chat(SYSTEM_SAFE_PROMPT, prompt)
    return {"result": result}

@app.post("/image")
async def analyze_image(file: UploadFile = File(...)):
    content = await file.read()
    prompt = (
        "A user uploaded a medical image for educational explanation. "
        "You must not diagnose. Describe general visual observations that a learner could notice and suggest next steps for seeking professional care."
    )
    explanation = call_openai_chat(SYSTEM_SAFE_PROMPT, prompt)
    return {"explanation": explanation}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
