import { Link } from "react-router-dom"

const users = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Alex Johnson", email: "alex@example.com" }
]

function Users() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users List</h1>

      <ul className="space-y-3">
        {users.map(user => (
          <li
            key={user.id}
            className="bg-white p-4 rounded shadow"
          >
            <Link
              to={`/users/${user.id}`}
              className="text-blue-600 font-semibold"
            >
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Users
