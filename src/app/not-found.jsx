import Link from 'next/link'
import React from 'react'

function NotFound() {
  return (
    <div className='text-3xl font-bold bg-blue-200 flex flex-col justify-center items-center py-80 space-y-3'>
       <h2>This page is not found!</h2>
       <Link href={"/"}>
        <button className="btn bg-green-400 text-white">Back to Home</button>
       </Link>
    </div>
  )
}

export default NotFound
