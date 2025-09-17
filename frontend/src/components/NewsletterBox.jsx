import React from 'react'

const NewsletterBox = () => {
    const onSubmitHandler = (event) => {
        event.preventDefault();
    }
    return (
        <div className='text-center mt-20'>
            <p className="text-2xl font-medium text-gray-800">
                Subscribe now and get 20% Off
            </p>
            <p className="text-gray-400 mt-3">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repudiandae, ducimus.
            </p>
            <form onSubmit={onSubmitHandler} className="w-full sm:w-1/2 flex gap-3 items-center mx-auto my-6 border border-gray-300">
                <input type="email" placeholder='Enter your email' className='w-full sm:flex-1 outline-none ps-4 ' required />
                <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
            </form>

            {/* <form className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
                <input className='w-full sm:flex-1 outline-none' type="email" placeholder='Enter your email' />
                <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
            </form> */}

        </div>
    )
}

export default NewsletterBox