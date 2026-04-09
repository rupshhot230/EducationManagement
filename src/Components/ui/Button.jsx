import React from 'react'

const Button = ({ title }) => {
    return (
        <button className='px-4 py-1 bg-black text-white rounded-md hover:bg-amber-600 transition duration-300'>
            {title}
        </button>
    )
}

export default Button