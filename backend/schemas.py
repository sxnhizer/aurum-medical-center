from pydantic import BaseModel
from datetime import date, datetime
from typing import Optional, List


class AdminLogin(BaseModel):
    email: str
    password: str


class PatientBase(BaseModel):
    full_name: str
    birth_date: date
    gender: str
    phone: str
    email: Optional[str] = None
    address: Optional[str] = None
    diagnosis: Optional[str] = None
    doctor: Optional[str] = None
    status: Optional[str] = "Активный"
    photo_url: Optional[str] = None


class PatientCreate(PatientBase):
    pass


class PatientUpdate(PatientBase):
    pass


class PatientDocumentResponse(BaseModel):
    id: int
    patient_id: int
    file_name: str
    file_path: str
    uploaded_at: datetime

    class Config:
        from_attributes = True


class PatientResponse(PatientBase):
    id: int
    created_at: datetime
    documents: List[PatientDocumentResponse] = []

    class Config:
        from_attributes = True


class StatsResponse(BaseModel):
    total_patients: int
    active_patients: int
    inactive_patients: int
    male_patients: int
    female_patients: int