from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import re

app = FastAPI()

# ✅ CORS (important for frontend connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Input model
class UserInput(BaseModel):
    job_description: str
    resume: str

# ✅ Home route
@app.get("/")
def home():
    return {"message": "Backend running successfully"}

# ✅ Skills list
SKILLS = ["python", "sql", "machine learning", "java", "react", "javascript"]

# ✅ Skill extractor function
def extract_skills(text):
    text = text.lower()
    found = []
    for skill in SKILLS:
        if re.search(rf"\b{skill}\b", text):
            found.append(skill.title())
    return found

# ✅ Main API
@app.post("/analyze")
def analyze(data: UserInput):
    jd_skills = extract_skills(data.job_description)
    resume_skills = extract_skills(data.resume)

    # missing skills
    missing = [s for s in jd_skills if s not in resume_skills]

    # score calculation
    score = int((len(resume_skills) / len(jd_skills)) * 100) if jd_skills else 0

    return {
        "required_skills": jd_skills,
        "your_skills": resume_skills,
        "missing_skills": missing,
        "match_score": f"{score}%",
        "learning_plan": [f"Learn {skill}" for skill in missing],
        "analysis": f"You match {score}% of the job requirements. You are missing {', '.join(missing) if missing else 'no major skills'}."
    }