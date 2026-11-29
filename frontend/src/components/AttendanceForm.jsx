
<form onSubmit={onSubmit} className="attendance-form">
    <h2>{editingId ? "Edit Attendance" : "Mark Attendance"}</h2>

    <div className="form-group">
        <label>Child</label>
        <select
            value={formData.child_id}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    child_id: e.target.value
                })
            }
            required
        >
            <option value="">Select Child</option>

            {children.map((child) => (
                <option key={child.id} value={child.id}>
                    {child.first_name} {child.last_name}
                </option>
            ))}
        </select>
    </div>

    <div className="form-group">
        <label>Date</label>
        <input
            type="date"
            value={formData.attendance_date}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    attendance_date: e.target.value
                })
            }
            required
        />
    </div>

    <div className="form-group">
        <label>Status</label>
        <select
            value={formData.status}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    status: e.target.value
                })
            }
        >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
        </select>
    </div>

    <button type="submit">
        {editingId ? "Update Attendance" : "Save Attendance"}
    </button>
</form>
