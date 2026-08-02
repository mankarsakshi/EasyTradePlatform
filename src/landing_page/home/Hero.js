import React from 'react'

const Hero = () => {
  return (
    <div className='container p-5'>

      <div className='row text-center'>
        <div className='col'>
          <img src="/media/Images/homeHero.png" alt="Hero" className='mb-5 w-50'/>
          <h1 className='mt-5'>Invest in Everything</h1>
          <p>Online platform to invest in stock,derivatives,mutual funds and more</p>
          <button className='px-4 py-2 btn btn-primary fs-6 mb-5' style={{width:'25%',margin:'0 auto'}}>Signup Now</button>
        </div>
      </div>

    </div>
  )
}

export default Hero
