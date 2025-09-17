import React from 'react'
import Container from '../global/Container'

const Banner = () => {
  return (
  
<Container>
    <div className='flex mt-15'>
        <div className='flex-1'>
            <h1 className='text-4xl text-blue-600 '>12+ Year of Experience</h1>
        <p className='text-2xl text-black mt-6'>we specialize in web development services, helping businesses of all sizes create engaging and effective websites that drive traffic, leads, and sales. Our team of experienced web developers is committed to delivering high-quality web development services that meet the unique needs of each of our clients, from small businesses to large enterprises.</p>
        </div>
        <div className='flex-1'>
            <img src="/assets/Images/portfolio w.avif" alt="img1" />
        </div>
    </div>
</Container>

  )
}

export default Banner