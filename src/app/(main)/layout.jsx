import BreakingNews from '@/components/shared/BreakingNews'
import Header from '@/components/shared/Header'
import Navbar from '@/components/shared/Navbar'
import React from 'react'

function MinLayout({ children }) {
    return (
        <>
            <Header></Header>
            <BreakingNews></BreakingNews>
            <Navbar></Navbar>
            {children}
        </>
    )
}

export default MinLayout
