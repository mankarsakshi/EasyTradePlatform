import React from 'react'

const RightSection = ({productName,productDescription,LearnMore,ImageURL}) => {
  return (
    <div className='container'>
      <div className='row'>
        <div className='col-6   mt-5 p-4' style={{width:"40%"}}>
          <h1 className='mb-4'>{productName}</h1>
          <p className='mb-3'>{productDescription}</p>
          <a href={LearnMore} style={{textDecoration:"none"}}>LearnMore  →</a>
        </div>
         <div className='col-6'>
          <img src={ImageURL} alt='product' style={{width:"100%",height:"auto"}}/>
         </div>
      </div>
    </div>
  )
}

export default RightSection
