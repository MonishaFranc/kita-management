
function TeachersList({ teachers, onEdit, onDelete }) {
    return (
        <div>
            <h2>Teachers List</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {teachers.map((teacher) => (
                        <tr key={teacher.id}>
                            <td>{teacher.id}</td>
                            <td>{teacher.first_name}</td>
                            <td>{teacher.last_name}</td>
                            <td>{teacher.email}</td>
                            <td>{teacher.phone}</td>
                            <td>
                                <button onClick={() => onEdit(teacher)}>
                                    Edit
                                </button>

                                <button onClick={() => onDelete(teacher.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {teachers.length === 0 && <p>No teachers found.</p>}
        </div>
    );
}

export default TeachersList;
