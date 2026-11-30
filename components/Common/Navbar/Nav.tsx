'use client'
import { navLinks } from '@/constant/constant'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState, useEffect, useRef } from 'react'
import { GiSriLanka } from 'react-icons/gi'
import { HiBars3BottomRight } from 'react-icons/hi2'
import { TbAirBalloon } from 'react-icons/tb'
import { useRouter } from 'next/navigation'
import { UserRound } from 'lucide-react'
import { IoMdArrowDropdown } from "react-icons/io";
import toast from 'react-hot-toast';

type User = {
    id: number;
    name: string;
    email: string;
}

type Props = {
    openNav: () => void,
    logout: () => void,
    user: User | null,
    isAuthenticated: boolean
}

const Nav = ({ openNav, user, isAuthenticated, logout }: Props) => {

    const [navBg, setNavBg] = useState(false)
    const [viewDrop, setViewDrop] = useState(false)

    const dropRef = useRef<HTMLDivElement>(null)

    const pathname = usePathname()
    const router = useRouter()

    const viewDropHandler = () => setViewDrop((prev) => !prev)

    useEffect(() => {
        if (!viewDrop) return

        const handleClickOutside = (e: MouseEvent) => {
            if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
                setViewDrop(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)

    }, [viewDrop])


    useEffect(() => {
        const handler = () => {
            setNavBg(window.scrollY >= 90 || (pathname !== '/' && pathname !== '/SignIn'))
        }

        handler()

        window.addEventListener("scroll", handler)
        return () => window.removeEventListener("scroll", handler)
    }, [pathname])

    const logoutHandler = async () => {
        try {
            await logout()
            toast.success('Logout Successful!')
            setViewDrop(false)
            router.refresh()
        } catch (err) {
            toast.error('Something went wrong!')
            setViewDrop(false)
        }
    }

    return (
        <div className={`${navBg ? "bg-blue-950 shadow-md" : "fixed"} transition-all duration-200 h-[12vh] z-[1000] fixed w-full`}>
            <div className='flex items-center h-full justify-between w-[90%] xl:w-[80%] mx-auto'>
                {/* logo */}
                <div className='flex items-center space-x-2'>
                    <div className='bg-rose-500 w-10 h-10 rounded-full flex items-center justify-center flex-col'>
                        <GiSriLanka className='w-6 h-6 text-white' />
                    </div>
                    <h1 className='text-white text-xl md:text-2xl uppercase font-bold'>Touring Sri Lanka</h1>
                </div>

                {/* Nav Links */}
                <div className='hidden lg:flex items-center space-x-10'>
                    {navLinks.map((link) => {
                        return <Link key={link.id} href={link.url}>
                            <p className="relative text-white text-base font-medium w-fit block after:block after:content-['']
                            after:absolute after:h-[3px] after:bg-yellow-300 after:w-full after:scale-x-0
                            hover:after:scale-x-100 after:duration-300 after:origin-left">{link.label}</p>
                        </Link>
                    })}
                </div>

                {/* Buttons */}
                <div className='flex items-center space-x-4'>

                    {!isAuthenticated ?
                        <Link href='/SignIn'
                            className='md:px-12 md:py-2.5 px-8 py-2 text-black text-base bg-white hover:bg-gray-200
                    transition-all duration-200 rounded-lg'>
                            Sign In
                        </Link> :

                        <div className="hidden md:flex items-center gap-2">
                            <div className="w-9 h-9 rounded-full bg-rose-500 flex items-center justify-center">
                                <UserRound className="w-5 h-5 text-white" />
                            </div>

                            <div ref={dropRef} className="relative text-white font-semibold flex items-center gap-1 ">
                                {user?.name} <IoMdArrowDropdown className='cursor-pointer' onClick={viewDropHandler} />

                                {viewDrop &&
                                    <div onClick={logoutHandler} className='bg-white text-black px-1 py-1 font-normal absolute top-9 right-0 w-max whitespace-nowrap rounded-md shadow-lg'>
                                        <h1 className='hover:bg-gray-300 font-semibold px-4 py-1 rounded-md transition-all duration-200 
                                        cursor-pointer'>Log Out</h1>
                                    </div>}
                            </div>


                        </div>
                    }


                    <HiBars3BottomRight onClick={openNav} className='text-white h-8 w-8 cursor-pointer lg:hidden' />
                </div>
            </div>
        </div>
    )
}

export default Nav