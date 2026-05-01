import React from 'react'
import logo from "@/assets/logo.png"
import Image from 'next/image'
import { format, compareAsc } from "date-fns";

function Header() {
  return (
    <div className='text-center p-10 space-y-4'>
        <Image src={logo} width={300} height={200} alt="logo" className='mx-auto'/>
        <p>Journalism Without Fear or Favour</p>
        <p className='font-medium'>{format(new Date(), "EEEE,  MMM  dd , yyyy")}</p>
    </div>
  )
}

export default Header
