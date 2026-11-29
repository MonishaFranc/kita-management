
function AttendanceList({ attendance, children, onEdit, onDelete }) {
    function getChildName(childId) {
        const child = children.find(
            (item) => item.id === childId
        );

        return child
            ? `${child.first_name} ${child.last_name}`
            : "Unknown Child";
    }

    return (
        <div>
            <h2>Attendance Records</h2>

            <table>
                <thead>
                    <tr>
                        <th>Child</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {attendance.map((record) => (
                        <tr key={record.id}>
                            <td>{getChildName(record.child_id)}</td>
                            <td>{record.attendance_date}</td>
                            <td>{record.status}</td>
                            <td>
                                <button onClick={() => onEdit(record)}>
                                    Edit
                                </button>

                                <button onClick={() => onDelete(record.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {attendance.length === 0 && (
                <p>No attendance records found.</p>
            )}
        </div>
    );
}

export default AttendanceList;
