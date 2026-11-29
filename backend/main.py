
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
import schemas
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="MiniHort")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to kita!",
        "app": "kita Management System"
    }


@app.get("/api/children", response_model=list[schemas.ChildResponse])
def get_children(db: Session = Depends(get_db)):
    return db.query(models.Child).all()


@app.post("/api/children", response_model=schemas.ChildResponse)
def create_child(
    child: schemas.ChildCreate,
    db: Session = Depends(get_db)
):
    new_child = models.Child(**child.model_dump())

    db.add(new_child)
    db.commit()
    db.refresh(new_child)

    return new_child


@app.get("/api/children/{child_id}", response_model=schemas.ChildResponse)
def get_child(child_id: int, db: Session = Depends(get_db)):
    child = db.query(models.Child).filter(
        models.Child.id == child_id
    ).first()

    if child is None:
        raise HTTPException(status_code=404, detail="Child not found")

    return child


@app.put("/api/children/{child_id}", response_model=schemas.ChildResponse)
def update_child(
    child_id: int,
    child_data: schemas.ChildCreate,
    db: Session = Depends(get_db)
):
    child = db.query(models.Child).filter(
        models.Child.id == child_id
    ).first()

    if child is None:
        raise HTTPException(status_code=404, detail="Child not found")

    for key, value in child_data.model_dump().items():
        setattr(child, key, value)

    db.commit()
    db.refresh(child)

    return child


@app.delete("/api/children/{child_id}")
def delete_child(child_id: int, db: Session = Depends(get_db)):
    child = db.query(models.Child).filter(
        models.Child.id == child_id
    ).first()

    if child is None:
        raise HTTPException(status_code=404, detail="Child not found")

    db.delete(child)
    db.commit()

    return {"message": "Child deleted successfully"}


@app.get("/api/classes", response_model=list[schemas.ClassResponse])
def get_classes(db: Session = Depends(get_db)):
    return db.query(models.Class).all()


@app.post("/api/classes", response_model=schemas.ClassResponse)
def create_class(class_data: schemas.ClassCreate, db: Session = Depends(get_db)):

    new_class = models.Class(**class_data.model_dump())

    db.add(new_class)
    db.commit()
    db.refresh(new_class)

    return new_class

@app.put("/api/classes/{class_id}", response_model=schemas.ClassResponse)
def update_class(class_id: int, class_data: schemas.ClassCreate, db: Session = Depends(get_db)):

    class_item = db.query(models.Class).filter(
        models.Class.id == class_id
    ).first()

    if class_item is None:
        raise HTTPException(status_code=404, detail="Class not found")

    for key, value in class_data.model_dump().items():
        setattr(class_item, key, value)

    db.commit()
    db.refresh(class_item)

    return class_item

@app.delete("/api/classes/{class_id}")
def delete_class(class_id: int, db: Session = Depends(get_db)):

    class_item = db.query(models.Class).filter(
        models.Class.id == class_id
    ).first()

    if class_item is None:
        raise HTTPException(status_code=404, detail="Class not found")

    db.delete(class_item)
    db.commit()

    return {"message": "Class deleted successfully"}

@app.get("/api/teachers", response_model=list[schemas.TeacherResponse])
def get_teachers(db: Session = Depends(get_db)):
    return db.query(models.Teacher).all()

@app.post("/api/teachers", response_model=schemas.TeacherResponse)
def create_teacher(teacher: schemas.TeacherCreate, db: Session = Depends(get_db)):

    new_teacher = models.Teacher(**teacher.model_dump())

    db.add(new_teacher)
    db.commit()
    db.refresh(new_teacher)

    return new_teacher

@app.put("/api/teachers/{teacher_id}", response_model=schemas.TeacherResponse)
def update_teacher(teacher_id: int, teacher_data: schemas.TeacherCreate, db: Session = Depends(get_db)):

    teacher = db.query(models.Teacher).filter(
        models.Teacher.id == teacher_id
    ).first()

    if teacher is None:
        raise HTTPException(status_code=404, detail="Teacher not found")

    for key, value in teacher_data.model_dump().items():
        setattr(teacher, key, value)

    db.commit()
    db.refresh(teacher)

    return teacher

@app.delete("/api/teachers/{teacher_id}")
def delete_teacher(teacher_id: int, db: Session = Depends(get_db)):

    teacher = db.query(models.Teacher).filter(
        models.Teacher.id == teacher_id
    ).first()

    if teacher is None:
        raise HTTPException(status_code=404, detail="Teacher not found")

    db.delete(teacher)
    db.commit()

    return {"message": "Teacher deleted successfully"}

@app.get("/api/attendance",
         response_model=list[schemas.AttendanceResponse])
def get_attendance(db: Session = Depends(get_db)):
    return db.query(models.Attendance).all()

@app.post("/api/attendance",
          response_model=schemas.AttendanceResponse)
def create_attendance(
    attendance: schemas.AttendanceCreate,
    db: Session = Depends(get_db)
):
    child = db.query(models.Child).filter(
        models.Child.id == attendance.child_id
    ).first()

    if child is None:
        raise HTTPException(
            status_code=404,
            detail="Child not found"
        )

    if attendance.status not in ["Present", "Absent"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be Present or Absent"
        )

    new_attendance = models.Attendance(
        **attendance.model_dump()
    )

    db.add(new_attendance)
    db.commit()
    db.refresh(new_attendance)

    return new_attendance

@app.put("/api/attendance/{attendance_id}",
         response_model=schemas.AttendanceResponse)
def update_attendance(
    attendance_id: int,
    attendance_data: schemas.AttendanceCreate,
    db: Session = Depends(get_db)
):
    attendance = db.query(models.Attendance).filter(
        models.Attendance.id == attendance_id
    ).first()

    if attendance is None:
        raise HTTPException(
            status_code=404,
            detail="Attendance not found"
        )

    child = db.query(models.Child).filter(
        models.Child.id == attendance_data.child_id
    ).first()

    if child is None:
        raise HTTPException(
            status_code=404,
            detail="Child not found"
        )

    if attendance_data.status not in ["Present", "Absent"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be Present or Absent"
        )

    for key, value in attendance_data.model_dump().items():
        setattr(attendance, key, value)

    db.commit()
    db.refresh(attendance)

    return attendance

@app.delete("/api/attendance/{attendance_id}")
def delete_attendance(
    attendance_id: int,
    db: Session = Depends(get_db)
):
    attendance = db.query(models.Attendance).filter(
        models.Attendance.id == attendance_id
    ).first()

    if attendance is None:
        raise HTTPException(
            status_code=404,
            detail="Attendance not found"
        )

    db.delete(attendance)
    db.commit()

    return {"message": "Attendance deleted successfully"}