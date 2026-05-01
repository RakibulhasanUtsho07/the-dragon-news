import React from 'react'

function LoadingSpinner() {
  return (
    <div className='flex justify-center items-center'>
        <p className='text-2xl font-bold'>global loading....</p>
        <span className="loading loading-spinner text-success"></span>
    </div>
  )
}

export default LoadingSpinner
