import { NavLink } from "react-router-dom"

function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-300 font-bold"
      : "text-white hover:text-yellow-300"

  return (
    <nav className="bg-blue-600 p-4 flex gap-6">
      <NavLink to="/" className={linkClass}>Home</NavLink>
      <NavLink to="/about" className={linkClass}>About</NavLink>
      <NavLink to="/users" className={linkClass}>Users</NavLink>
    </nav>
  )
}

export default Navbar
