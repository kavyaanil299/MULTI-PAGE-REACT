import { Link } from "react-router-dom"

function About() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">About</h1>
      <p className="mb-4">
        This application is built for learning React Routing.
      </p>

      <Link
        to="/"
        className="text-blue-600 underline"
      >
        Go Back Home
      </Link>
    </div>
  )
}

export default About
