import React from 'react'

const Brokerage = () => {
  return (
   <div className='container'>
    <div className='row p-5 mt-5 text-center border-top'>
      <div className='col-8 p-4 mt-3 mb-3'>
        <a href='' style={{textDecoration:"none"}}><h3 className='fs-5'>Brokerage calculator</h3></a>
        <ul style={{textAlign:"left",lineHeight:"2.5"}} className='text-muted fs-6'>
          <li>Securities/Commodities transaction tax</li>
          <li>Transaction/Turnover Charges</li>
          <li>Call & trade</li>
          <li>Stamp charges</li>
          <li>NRI brokerage charges</li>
          <li>Account with no debit balance</li>
          <li>Charges for Investor's Protection Fund Trust (IPFT) by NSE</li>
          <li>Margin Trading Facility (MTF)</li>
        </ul>
      </div>
      <div className='col-4 p-4 mt-3 mb-3'>
        <a href='' style={{ textDecoration:"none"}}><h3 className='fs-5'>List of charges</h3></a>
        <ul  style={{textAlign:"left",lineHeight:"2.5"}} className='text-muted fs-6'>
          <li>GST</li>
          <li>SEBI Charges</li>
          <li>DP (Depository participant) charges</li>
          <li>Pledging charges</li>
          <li>AMC (Account maintenance charges)</li>
          <li>Corporate action order charges</li>
          <li>Off-market transfer charges</li>
          <li>Physical CMR request</li>
        </ul>
      </div>
    </div>
   </div>
  )
}

export default Brokerage
