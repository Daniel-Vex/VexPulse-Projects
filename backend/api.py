from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from main import build_dashboard_json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # depois restringe
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/dashboard")
def dashboard():
    return build_dashboard_json()