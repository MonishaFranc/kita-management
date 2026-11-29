
from sqlalchemy import String, Integer, Date, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from database import Base
from datetime import date


class Child(Base):
    __tablename__ = "children"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    first_name: Mapped[str] = mapped_column(String(100))
    last_name: Mapped[str] = mapped_column(String(100))
    date_of_birth: Mapped[date] = mapped_column(Date)

    parent_name: Mapped[str] = mapped_column(String(100))
    parent_phone: Mapped[str] = mapped_column(String(30))

class Class(Base):
    __tablename__ = "classes"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    name: Mapped[str] = mapped_column(String(100))
    teacher_name: Mapped[str] = mapped_column(String(100))
    room_number: Mapped[str] = mapped_column(String(30))

class Teacher(Base):
    __tablename__ = "teachers"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    first_name: Mapped[str] = mapped_column(String(100))
    last_name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(150))
    phone: Mapped[str] = mapped_column(String(30))

class Attendance(Base):
    __tablename__ = "attendance"

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, index=True
    )

    child_id: Mapped[int] = mapped_column(
        ForeignKey("children.id")
    )

    attendance_date: Mapped[date] = mapped_column(Date)

    status: Mapped[str] = mapped_column(String(20))