
import { useEffect, useState } from "react";
import api from "../services/api";

import AttendanceForm from "../components/AttendanceForm";
import AttendanceList from "../components/AttendanceList";

function Attendance() {
    const today = new Date().toISOString().slice(0, 10);

    const [children, setChildren] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        child_id: "",
        attendance_date: today,
        status: "Present"
    });

    useEffect(() => {
        fetchChildren();
        fetchAttendance();
    }, []);

    async function fetchChildren() {
        try {
            const response = await api.get("/children");
            setChildren(response.data);
        } catch (error) {
            console.error("Error fetching children:", error);
        }
    }

    async function fetchAttendance() {
        try {
            const response = await api.get("/attendance");
            setAttendance(response.data);
        } catch (error) {
            console.error("Error fetching attendance:", error);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const data = {
            ...formData,
            child_id: Number(formData.child_id)
        };

        try {
            if (editingId !== null) {
                await api.put(`/attendance/${editingId}`, data);
            } else {
                await api.post("/attendance", data);
            }

            resetForm();
            fetchAttendance();
        } catch (error) {
            console.error("Error saving attendance:", error);
            alert(
                error.response?.data?.detail ||
                "Could not save attendance."
            );
        }
    }

    function handleEdit(record) {
        setEditingId(record.id);

        setFormData({
            child_id: String(record.child_id),
            attendance_date: record.attendance_date,
            status: record.status
        });
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this attendance record?")) {
            return;
        }

        try {
            await api.delete(`/attendance/${id}`);
            fetchAttendance();
        } catch (error) {
            console.error("Error deleting attendance:", error);
            alert("Could not delete attendance.");
        }
    }

    function resetForm() {
        setEditingId(null);

        setFormData({
            child_id: "",
            attendance_date: today,
            status: "Present"
        });
    }

    return (
        <div className="page-container">
            <h1>Attendance Management</h1>

            <AttendanceForm
                children={children}
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmit}
                editingId={editingId}
            />

            {editingId !== null && (
                <button type="button" onClick={resetForm}>
                    Cancel Edit
                </button>
            )}

            <AttendanceList
                attendance={attendance}
                children={children}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default Attendance;
