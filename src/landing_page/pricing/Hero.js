import React from 'react'

const Hero = () => {
  return (
   <div className='container'>
    <div className='row text-center border-bottom'>
      <h3 className='mt-5'>Charges</h3>
      <h4 className='mt-2 text-muted mb-5 '>List of all charges and taxes</h4>
      <div className='col-4 mt-5'>
            <img src='media/Images/pricing0.svg'/>
            <h3>Free equity delivery</h3>
            <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
      </div>
      <div className='col-4 mt-5'>
              <img src='media/Images/intradayTrades.svg'/>
              <h3>Intraday and F&O trades</h3>
              <p className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
      </div>
      <div className='col-4 mt-5'>
              <img src='media/Images/pricing0.svg'/>
              <h3>Free direct MF</h3>
              <p className='text-muted'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
      </div>
    </div>

   </div>
  )
}

export default Hero
