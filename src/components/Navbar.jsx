import React from 'react'
import { useState } from 'react'
import Button from './Button'
import './Navbar.css'
import Dropdown from './Dropdown'
import { navLinks } from '../data/NavbarLink'

export default function Navbar() {
    const [open, setOpen] = useState(null)
    return (
        <nav className="flex justify-around items-center h-20 w-full bg-black">
            <div className='text-white'>SolveAtlas</div>
            <ul className='flex justify-center items-center gap-10'>
                {navLinks.map((link) => {
                    return (
                        <li key={link.id} className="relative"
                            onMouseEnter={() => link.submenu && setOpen(link.id)}
                            onMouseLeave={() => link.submenu && setOpen(null)}
                        >
                            <a
                                className="text-white decoration-0 px-3 py-4 hover:bg-gray-500 rounded-5xl hover:text-amber-100"
                                href={link.path}
                                onClick={() => setOpen(prev => !prev)}
                            >
                                {link.name}
                            </a>

                            {/* Show Dropdown */}
                            {link.submenu && open === link.id &&
                                <Dropdown items={link.submenu}/>}
                        </li>
                    )
                })}
            </ul>
            <Button></Button>



        </nav>
    )
}

