import { useParams, useNavigate } from "react-router-dom"

const users = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Alex Johnson", email: "alex@example.com" }
]

function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const user = users.find(u => u.id === Number(id))

  if (!user) {
    return <p className="p-6">User not found</p>
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">User Details</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <button
        onClick={() => navigate("/users")}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Go Back
      </button>
    </div>
  )
}

export default UserDetail
