import React from 'react'

const Herosection = () => {
    return (
        <div className='flex flex-col items-center justify-center gap-4 mt-20 text-center px-4'>
            <h1 className='text-4xl font-bold'>Welcome to EduLearn</h1>
            <p className='text-lg text-gray-600'>Your gateway to quality education and learning resources.</p>
            <button className='px-6 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600 transition duration-300'>Get Started</button>
        </div>
    )
}

export default Herosection