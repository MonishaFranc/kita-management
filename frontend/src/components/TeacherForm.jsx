
function TeacherForm({ formData, setFormData, onSubmit, editingId }) {
    return (
        <form onSubmit={onSubmit}>
            <h2>{editingId ? "Edit Teacher" : "Add Teacher"}</h2>

            <input
                type="text"
                placeholder="First Name"
                value={formData.first_name}
                onChange={(e) =>
                    setFormData({ ...formData, first_name: e.target.value })
                }
                required
            />

            <input
                type="text"
                placeholder="Last Name"
                value={formData.last_name}
                onChange={(e) =>
                    setFormData({ ...formData, last_name: e.target.value })
                }
                required
            />

            <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                }
                required
            />

            <input
                type="text"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                }
                required
            />

            <button type="submit">
                {editingId ? "Update Teacher" : "Add Teacher"}
            </button>
        </form>
    );
}

export default TeacherForm;
