
import { useEffect, useState } from "react";

import api from "../services/api";
import ChildForm from "../components/ChildForm";
import ChildrenList from "../components/ChildrenList";

function Children() {

    // State variables
    const [children, setChildren] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        date_of_birth: "",
        parent_name: "",
        parent_phone: ""
    });

    // Fetch all children from backend
    const fetchChildren = async () => {
        try {
            const response = await api.get("/children");
            setChildren(response.data);
        } catch (error) {
            console.error("Error fetching children:", error);
        }
    };

    // Load children when page opens
    useEffect(() => {
        fetchChildren();
    }, []);

    // Add or Update child
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId !== null) {
                await api.put(`/children/${editingId}`, formData);
                alert("Child updated successfully!");
            } else {
                await api.post("/children", formData);
                alert("Child added successfully!");
            }

            // Clear form
            setFormData({
                first_name: "",
                last_name: "",
                date_of_birth: "",
                parent_name: "",
                parent_phone: ""
            });

            setEditingId(null);

            // Refresh children list
            await fetchChildren();

        } catch (error) {
            console.error("Error saving child:", error);
            alert("Could not save child.");
        }
    };

    // Edit child
    const handleEdit = (child) => {

        setFormData({
            first_name: child.first_name,
            last_name: child.last_name,
            date_of_birth: child.date_of_birth,
            parent_name: child.parent_name,
            parent_phone: child.parent_phone
        });

        setEditingId(child.id);
    };

    // Delete child
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this child?")) {
            return;
        }

        try {
            await api.delete(`/children/${id}`);

            alert("Child deleted successfully!");

            await fetchChildren();

        } catch (error) {
            console.error("Error deleting child:", error);
            alert("Could not delete child.");
        }
    };

    // Frontend UI
    return (
        <div className="page-container" id="children">

            <h1>Children Management</h1>

            <section>
                <h2>
                    {editingId !== null ? "Edit Child" : "Add New Child"}
                </h2>

                <ChildForm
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
                                first_name: "",
                                last_name: "",
                                date_of_birth: "",
                                parent_name: "",
                                parent_phone: ""
                            });
                        }}
                    >
                        Cancel Edit
                    </button>
                )}
            </section>

            <section>
                <h2>Children List</h2>

                <ChildrenList
                    children={children}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </section>

        </div>
    );
}

export default Children;

        