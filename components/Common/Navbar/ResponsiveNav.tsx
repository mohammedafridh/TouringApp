"use client"
import React, {useState} from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'
import { useAuth } from '@/context/AuthContext'

const ResponsiveNav = () => {
    const[showNav,setShowNav]=useState(false)

    const handleNavShow = ()=>setShowNav(true)
    const handleNavClose = ()=>setShowNav(false)

    const {user,loading,isAuthenticated,logout} = useAuth()


  return (
    <div>
        <Nav openNav={handleNavShow} user={user} isAuthenticated={isAuthenticated} logout={logout}/>
        <MobileNav showNav={showNav} closeNav={handleNavClose} user={user} isAuthenticated={isAuthenticated} logout={logout}/>
    </div>
  )
}

export default ResponsiveNav