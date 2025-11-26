import React from 'react'
import { Link } from 'react-router-dom'
const ErrorPage = () => {
  return (
    <div>
      404 - Page Not Found
      <Link to="/">go to home page</Link>
    </div>
  )
}

export default ErrorPage
