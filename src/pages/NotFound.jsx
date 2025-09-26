import React from 'react'
import { Link } from 'react-router'

export const NotFound = () => {
  return (
    <>
     <div className="flex flex-col items-center justify-center text-white px-4 py-20">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-gray-400 mb-6 text-center">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-block bg-blue-600 hover:bg-blue-500 transition-colors px-6 py-2 rounded text-white font-medium"
      >
        Go back home
      </Link>
    </div>
    </>
  )
}
