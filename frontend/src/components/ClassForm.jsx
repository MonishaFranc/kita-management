
function ClassForm({ formData, setFormData, onSubmit, editingId }) {

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <form onSubmit={onSubmit} className="child-form">

            <input
                name="name"
                placeholder="Class Name"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <input
                name="teacher_name"
                placeholder="Teacher Name"
                value={formData.teacher_name}
                onChange={handleChange}
                required
            />

            <input
                name="room_number"
                placeholder="Room Number"
                value={formData.room_number}
                onChange={handleChange}
                required
            />

            <button type="submit">
                {editingId !== null ? "Update Class" : "Add Class"}
            </button>

        </form>
    );
}

export default ClassForm;
