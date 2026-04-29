import os
import shutil

from fastapi import FastAPI, Depends, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

import models
import crud
from database import engine, SessionLocal
from schemas import AdminLogin, PatientCreate, PatientUpdate


models.Base.metadata.create_all(bind=engine)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

app = FastAPI(title="Aurum Medical Center API")

app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.on_event("startup")
def startup():
    db = SessionLocal()
    crud.create_default_admin(db)
    db.close()


@app.get("/")
def home():
    return {"message": "Aurum Medical Center API is running"}


@app.post("/admin/login")
def admin_login(data: AdminLogin, db: Session = Depends(get_db)):
    admin = crud.login_admin(db, data.email, data.password)

    if not admin:
        raise HTTPException(status_code=401, detail="Неверная почта или пароль")

    return {
        "message": "Успешный вход",
        "admin": {
            "id": admin.id,
            "email": admin.email,
            "full_name": admin.full_name,
            "role": admin.role
        }
    }


@app.get("/patients")
def get_patients(search: str = "", db: Session = Depends(get_db)):
    return crud.get_patients(db, search)


@app.get("/patients/{patient_id}")
def get_patient(patient_id: int, db: Session = Depends(get_db)):
    patient = crud.get_patient(db, patient_id)

    if not patient:
        raise HTTPException(status_code=404, detail="Пациент не найден")

    return patient


@app.post("/patients")
def create_patient(patient: PatientCreate, db: Session = Depends(get_db)):
    return crud.create_patient(db, patient)


@app.put("/patients/{patient_id}")
def update_patient(patient_id: int, patient: PatientUpdate, db: Session = Depends(get_db)):
    updated = crud.update_patient(db, patient_id, patient)

    if not updated:
        raise HTTPException(status_code=404, detail="Пациент не найден")

    return updated


@app.delete("/patients/{patient_id}")
def delete_patient(patient_id: int, db: Session = Depends(get_db)):
    deleted = crud.delete_patient(db, patient_id)

    if not deleted:
        raise HTTPException(status_code=404, detail="Пациент не найден")

    return {"message": "Пациент удалён"}


@app.post("/patients/{patient_id}/documents")
def upload_patient_document(
    patient_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    patient = crud.get_patient(db, patient_id)

    if not patient:
        raise HTTPException(status_code=404, detail="Пациент не найден")

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Можно загружать только PDF")

    patient_folder = os.path.join(UPLOAD_DIR, f"patient_{patient_id}")
    os.makedirs(patient_folder, exist_ok=True)

    file_path = os.path.join(patient_folder, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    db_file_path = file_path.replace("\\", "/")

    return crud.add_patient_document(
        db=db,
        patient_id=patient_id,
        file_name=file.filename,
        file_path=db_file_path
    )


@app.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    return crud.get_stats(db)