import React from 'react'
import Container from '../global/Container'
import Banner from '../Banner/Banner'
import Footer from '../footer/Footer'

const Navbar = () => {
  return (
    <Container>
      
      <nav className='flex items-center justify-between py-5'>
      <div className='flex items-center gap-2'>
        <span className='text-blue-600'>portfolio</span>

      </div>
      <div>
        <ul className='flex items-center gap-8 font-bold'>
          <li>Home</li>
          <li>Developer</li>
          <li>Services</li>
          <li>Portfolio</li>
          <li>Contact</li>

        </ul>
      </div>
      </nav>

    <div className='flex flex-col justify-center items-center mt-20'>
<h1 className='text-5xl mt-2 text-blue-600 font-bold'>we ensure your <br />quality website</h1>
<p className=' text-xl mt-4 text-black'>Since 2012 we are working in Web Development sector.We always try <br /> to provide best services valuable clients</p>

    </div>
   <div className='flex justify-center mt-8'>
     <button className="btn btn-wide">search</button>
   </div>


<Banner />
<Footer />
    </Container>
  )
}

export default Navbar