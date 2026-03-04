import React from 'react'
import './Error.css'
import { Link } from 'react-router-dom'

function Error() {
  return (
    <section className="error-not">
        <h1>404 Not Found</h1>
        <p>Your visited page not found. You may go home page.</p>
        <button><Link to="/">Back to home page</Link></button>
    </section>
  )
}

export default Error
