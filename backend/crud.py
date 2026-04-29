from models import Admin, Patient, PatientDocument


def create_default_admin(db):
    admin = db.query(Admin).filter(Admin.email == "admin@aurum.kz").first()

    if not admin:
        new_admin = Admin(
            email="admin@aurum.kz",
            password="123456",
            full_name="Главный администратор",
            role="Администратор"
        )

        db.add(new_admin)
        db.commit()
        db.refresh(new_admin)

    return True


def login_admin(db, email, password):
    return db.query(Admin).filter(
        Admin.email == email,
        Admin.password == password
    ).first()


def get_patients(db, search=""):
    query = db.query(Patient)

    if search:
        query = query.filter(Patient.full_name.ilike(f"%{search}%"))

    return query.order_by(Patient.id.desc()).all()


def get_patient(db, patient_id):
    return db.query(Patient).filter(Patient.id == patient_id).first()


def create_patient(db, patient):
    new_patient = Patient(**patient.dict())
    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)
    return new_patient


def update_patient(db, patient_id, patient):
    db_patient = db.query(Patient).filter(Patient.id == patient_id).first()

    if not db_patient:
        return None

    for key, value in patient.dict().items():
        setattr(db_patient, key, value)

    db.commit()
    db.refresh(db_patient)
    return db_patient


def delete_patient(db, patient_id):
    db_patient = db.query(Patient).filter(Patient.id == patient_id).first()

    if not db_patient:
        return None

    db.delete(db_patient)
    db.commit()
    return db_patient


def add_patient_document(db, patient_id, file_name, file_path):
    document = PatientDocument(
        patient_id=patient_id,
        file_name=file_name,
        file_path=file_path
    )

    db.add(document)
    db.commit()
    db.refresh(document)
    return document


def get_stats(db):
    total = db.query(Patient).count()
    active = db.query(Patient).filter(Patient.status == "Активный").count()
    inactive = db.query(Patient).filter(Patient.status == "Неактивный").count()
    male = db.query(Patient).filter(Patient.gender == "Мужской").count()
    female = db.query(Patient).filter(Patient.gender == "Женский").count()

    return {
        "total_patients": total,
        "active_patients": active,
        "inactive_patients": inactive,
        "male_patients": male,
        "female_patients": female
    }