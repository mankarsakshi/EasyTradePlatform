import React from 'react'

const Education = () => {
  return (
   <div className='container mt-5'>
      <div className='row'>
        <div className='col-6'>
            <img src='media/Images/education.svg' style={{width:"90%"}}/>
          </div>
        <div className='col-6'>
          <h2 className='mb-3 mt-5 fs-2'>Free and open market education</h2>
          <p className='mt-4'>varsity,the largest online stock market education book in the world covering everything from the basics to advanced training </p>
           <a href='' style={{textDecoration:"None"}}>Versity <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
           <p className='mt-5'>TradingQ&A, the most active trading and investment community india for all your market related queries</p>
           <a href='' style={{textDecoration:"None"}}>TradingQ%&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
        </div>
        
          
      </div>
    </div>
  )
}

export default Education
