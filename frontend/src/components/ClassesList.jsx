
function ClassesList({ classes, onEdit, onDelete }) {

    return (
        <table className="children-table">

            <thead>
                <tr>
                    <th>ID</th>
                    <th>Class Name</th>
                    <th>Teacher</th>
                    <th>Room Number</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {classes.map((classItem) => (
                    <tr key={classItem.id}>
                        <td>{classItem.id}</td>
                        <td>{classItem.name}</td>
                        <td>{classItem.teacher_name}</td>
                        <td>{classItem.room_number}</td>

                        <td>
                            <button onClick={() => onEdit(classItem)}>
                                Edit
                            </button>

                            <button onClick={() => onDelete(classItem.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>

        </table>
    );
}

export default ClassesList;
