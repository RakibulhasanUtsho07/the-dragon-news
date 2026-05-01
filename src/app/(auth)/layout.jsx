import Navbar from '@/components/shared/Navbar'
import React from 'react'

function AuthLayout({children}) {
  return (
    <>
      <Navbar></Navbar>
      {children}
    </>
  )
}

export default AuthLayout