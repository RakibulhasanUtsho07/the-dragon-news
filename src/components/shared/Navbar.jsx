"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import userAvatar from '@/assets/user.png'
import Image from 'next/image'
import NavLink from './NavLink'
import { authClient } from "@/lib/auth-client"
function Navbar() {


    const { data: session, isPending } = authClient.useSession()

    const user = session?.user

    console.log(user, "data user")
    return (
        <div className='flex justify-between container mx-auto '>
            <div>

            </div>
            <ul className='flex gap-5 justify-center items-center py-4'>
                <li>
                    <NavLink href={"/"}>Home</NavLink>
                </li>
                <li>
                    <NavLink href={"/about-us"}>About</NavLink>
                </li>
                <li>
                    <NavLink href={"/career"}>Career</NavLink>
                </li>
            </ul>
            {isPending ? <span className="loading loading-infinity loading-md"></span> :
                user ? <div className=' flex gap-3 justify-end'>
                    <h4 className='font-semibold flex items-center'>{user?.name}</h4>
                    <Image className='my-auto rounded-full' src={user?.image || userAvatar} width={40} height={40} alt="User avatar" />

                    <Link href={"/login"} className='btn bg-blue-500 text-white px-4 py-3 my-auto'>
                        <button onClick={async()=>await authClient.signOut()}>Logout</button>
                    </Link>

                </div> :
                    <Link href={"/login"} className='btn bg-blue-500 text-white px-4 py-3 my-auto'>
                        <button >Login</button>
                    </Link>

            }

        </div>
    )
}

export default Navbar
