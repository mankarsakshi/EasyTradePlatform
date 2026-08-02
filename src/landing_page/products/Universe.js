import React from 'react'

const Universe = () => {
  return (
   <div className='container mt-5'>
      <div className='row text-center'>
        <h1 className='mt-3'>The Zerodha Universe</h1>
        <p className='mb-5 mt-3'>Extend your trading and investment experience even further with our partner platforms</p>
        
         <div className='col-4 p-3'>
          <img src="media/Images/sensibullLogo.svg" alt='product' style={{width:"50%",height:"auto"}} className='mb-4'/>
          <p className='text-small text-muted ' style={{fontSize:"13px"}} >Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more.</p>
         </div>
          <div className='col-4 p-3'>
          <img src="media/Images/streakLogo.png" alt='product' style={{width:"30%",height:"auto"}} className='mb-4'/>
          <p className='text-small text-muted ' style={{fontSize:"13px"}}>Systematic trading platform
            that allows you to create and backtest
            strategies without coding.</p>
         </div>
          <div className='col-4 p-3'>
          <img src="media/Images/dittoLogo.png" alt='product' style={{width:"30%",height:"auto"}} className='mb-4'/>
          <p className='text-small text-muted ' style={{fontSize:"13px"}}>Personalized advice on life
            and health insurance. No spam
            and no mis-selling.</p>
         </div>
      </div>
    </div>
  )
}

export default Universe
