function ChildForm({ formData, setFormData, onSubmit }) {

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <form onSubmit={onSubmit} className="child-form">

            <input
                name="first_name"
                placeholder="First Name"
                value={formData.first_name}
                onChange={handleChange}
                required
            />

            <input
                name="last_name"
                placeholder="Last Name"
                value={formData.last_name}
                onChange={handleChange}
                required
            />

            <input
                type="date"
                name="date_of_birth"
                value={formData.date_of_birth}
                onChange={handleChange}
                required
            />

            <input
                name="parent_name"
                placeholder="Parent Name"
                value={formData.parent_name}
                onChange={handleChange}
                required
            />

            <input
                name="parent_phone"
                placeholder="Parent Phone"
                value={formData.parent_phone}
                onChange={handleChange}
                required
            />

            <button type="submit">Add Child</button>

        </form>
    );
}

export default ChildForm;