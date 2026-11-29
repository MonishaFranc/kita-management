
function ChildrenList({ children, onEdit, onDelete }) {

    return (
        <table className="children-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Date of Birth</th>
                    <th>Parent Name</th>
                    <th>Phone</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {children.map((child) => (
                    <tr key={child.id}>
                        <td>{child.id}</td>
                        <td>{child.first_name}</td>
                        <td>{child.last_name}</td>
                        <td>{child.date_of_birth}</td>
                        <td>{child.parent_name}</td>
                        <td>{child.parent_phone}</td>
                        <td>
                            <button onClick={() => onEdit(child)}>
                                Edit
                            </button>

                            <button onClick={() => onDelete(child.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default ChildrenList;
