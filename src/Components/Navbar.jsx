import React, { use } from 'react'
import Button from './ui/Button'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const navlinks = [
        {
            name: "Home",
            link: "/home"
        },
        {
            name: "About",
            link: "/about"
        },
        {
            name: "Courses",
            link: "/courses"
        },
        {
            name: "Educators",
            link: "/educators"
        },
        {
            name: "Contact",
            link: "/contact"
        }
    ]
    return (
        <nav className=' py-5 fixed top-0 left-0 right-0 bg-white z-50 px-4 border-b border-gray-500'>
            {/* desktop navbar */}
            <div className='flex justify-between '>
                <div className='text-2xl font-bold'>
                    <a href="/home">Edu<span className='text-amber-500'>Learn</span></a>
                </div>
                <div className='flex item-center gap-8'>
                    {navlinks.map((item, index) => {
                        return (
                            <a key={index} href={item.link} className='hover:text-amber-500'>
                                {item.name}
                            </a>
                        )
                    })}
                    <Button title="Get Started" />
                </div>
            </div>
            {/* mobile navbar */}
            {isOpen && (
                <div>
                    <div>
                        {navlinks.map((item, index) => {
                            return (
                                <a key={index} href={item.link} className='block py-2 hover:text-amber-500'>
                                    {item.name}
                                </a>
                            )
                        })}
                    </div>
                </div>
            )

            }

        </nav>
    )
}

export default Navbar