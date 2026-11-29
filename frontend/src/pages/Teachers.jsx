
import { useEffect, useState } from "react";
import api from "../services/api";
import TeacherForm from "../components/TeacherForm";
import TeachersList from "../components/TeachersList";

function Teachers() {
    const [teachers, setTeachers] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: ""
    });

    useEffect(() => {
        fetchTeachers();
    }, []);

    async function fetchTeachers() {
        try {
            const response = await api.get("/teachers");
            setTeachers(response.data);
        } catch (error) {
            console.error("Error fetching teachers:", error);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            if (editingId !== null) {
                await api.put(`/teachers/${editingId}`, formData);
            } else {
                await api.post("/teachers", formData);
            }

            resetForm();
            fetchTeachers();
        } catch (error) {
            console.error("Error saving teacher:", error);
            alert("Could not save teacher.");
        }
    }

    function handleEdit(teacher) {
        setEditingId(teacher.id);

        setFormData({
            first_name: teacher.first_name,
            last_name: teacher.last_name,
            email: teacher.email,
            phone: teacher.phone
        });
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this teacher?")) return;

        try {
            await api.delete(`/teachers/${id}`);
            fetchTeachers();
        } catch (error) {
            console.error("Error deleting teacher:", error);
        }
    }

    function resetForm() {
        setEditingId(null);
        setFormData({
            first_name: "",
            last_name: "",
            email: "",
            phone: ""
        });
    }

    return (
        <div className="page-container">
            <h1>Teachers Management</h1>

            <TeacherForm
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

            <TeachersList
                teachers={teachers}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default Teachers;
