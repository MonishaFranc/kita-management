
from pydantic import BaseModel, ConfigDict
from datetime import date


class ChildCreate(BaseModel):
    first_name: str
    last_name: str
    date_of_birth: date
    parent_name: str
    parent_phone: str


class ChildResponse(ChildCreate):
    id: int
    
    model_config = ConfigDict(from_attributes=True)

class ClassCreate(BaseModel):
    name: str
    teacher_name: str
    room_number: str


class ClassResponse(ClassCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)

class TeacherCreate(BaseModel):
    first_name: str
    last_name: str
    email: str
    phone: str


class TeacherResponse(TeacherCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)

class AttendanceCreate(BaseModel):
    child_id: int
    attendance_date: date
    status: str

class AttendanceResponse(AttendanceCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)
