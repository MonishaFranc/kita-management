
import { useEffect, useState } from "react";

import api from "../services/api";
import ClassForm from "../components/ClassForm";
import ClassesList from "../components/ClassesList";

function Classes() {

    const [classes, setClasses] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        teacher_name: "",
        room_number: ""
    });

    // Get all classes
    const fetchClasses = async () => {
        try {
            const response = await api.get("/classes");
            setClasses(response.data);
        } catch (error) {
            console.error("Error fetching classes:", error);
        }
    };

    useEffect(() => {
        fetchClasses();
    }, []);

    // Add or Update class
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId !== null) {
                await api.put(`/classes/${editingId}`, formData);
                alert("Class updated successfully!");
            } else {
                await api.post("/classes", formData);
                alert("Class added successfully!");
            }

            setFormData({
                name: "",
                teacher_name: "",
                room_number: ""
            });

            setEditingId(null);
            await fetchClasses();

        } catch (error) {
            console.error("Error saving class:", error);
            alert("Could not save class.");
        }
    };

    // Edit class
    const handleEdit = (classItem) => {
        setFormData({
            name: classItem.name,
            teacher_name: classItem.teacher_name,
            room_number: classItem.room_number
        });

        setEditingId(classItem.id);
    };

    // Delete class
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this class?")) {
            return;
        }

        try {
            await api.delete(`/classes/${id}`);
            await fetchClasses();
            alert("Class deleted successfully!");
        } catch (error) {
            console.error("Error deleting class:", error);
            alert("Could not delete class.");
        }
    };

    return (
        <div className="page-container">

            <h1>Classes Management</h1>

            <section>
                <h2>
                    {editingId !== null ? "Edit Class" : "Add New Class"}
                </h2>

                <ClassForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={handleSubmit}
                    editingId={editingId}
                />

                {editingId !== null && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingId(null);
                            setFormData({
                                name: "",
                                teacher_name: "",
                                room_number: ""
                            });
                        }}
                    >
                        Cancel Edit
                    </button>
                )}
            </section>

            <section>
                <h2>Classes List</h2>

                <ClassesList
                    classes={classes}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </section>

        </div>
    );
}

export default Classes;
