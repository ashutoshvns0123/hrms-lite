
from datetime import date

from fastapi import FastAPI, HTTPException
from database import engine, SessionLocal
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import models, schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="HRMS Lite API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "HRMS Lite Backend Running"}

@app.post("/employees")
def add_employee(emp: schemas.EmployeeCreate):
    db = SessionLocal()

    existing = db.query(models.Employee).filter(
        models.Employee.employee_id == emp.employee_id
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Employee already exists")

    new_emp = models.Employee(**emp.dict())
    db.add(new_emp)
    db.commit()
    db.refresh(new_emp)

    return new_emp


@app.get("/employees")
def get_employees():
    db = SessionLocal()
    return db.query(models.Employee).all()


@app.delete("/employees/{emp_id}")
def delete_employee(emp_id: str):
    db = SessionLocal()

    emp = db.query(models.Employee).filter(
        models.Employee.employee_id == emp_id
    ).first()

    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    db.delete(emp)
    db.commit()

    return {"message": "Employee deleted"}


@app.post("/attendance")
def mark_attendance(att: schemas.AttendanceCreate):
    db = SessionLocal()

    new_att = models.Attendance(**att.dict())

    db.add(new_att)
    db.commit()

    return {"message": "Attendance marked"}


@app.get("/attendance/{employee_id}")
def get_attendance(employee_id: str):
    db = SessionLocal()

    return db.query(models.Attendance).filter(
        models.Attendance.employee_id == employee_id
    ).all()

@app.get("/attendance")
def get_all_attendance(date: Optional[date] = None):
    db = SessionLocal()
    if date:
        records = db.query(models.Attendance).filter(models.Attendance.date == date).all()
    else:
        records = db.query(models.Attendance).all()
    return records
