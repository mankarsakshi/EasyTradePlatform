import React from 'react'

const LeftSection = ({imageURL,productName,productDescription,tryDemo,learnMore,googlePlay,appStore,}) => {
  return (
    <div className='container mb-5'>
        <div className='row '>
        <div className='col-4 mr-5'>
          <img src={imageURL} alt='product' style={{width:"100%",height:"auto"}} />
        </div>
        <div className='col-2'>

        </div>
         <div className='col-4 mt-4 p-4' style={{width:"40%"}} >
          <h1 className='mb-4'>{productName}</h1>
          <p className='mb-3'>{productDescription}</p>
          <div>
            <a href={tryDemo} style={{textDecoration:"none"}}> Try Demo →</a>
          <a href={learnMore} style={{marginLeft:"50px",textDecoration:"none"}}> Learn More →</a>
          </div>
          <div className='mt-3 mb-5'>
            <a href={googlePlay}> <img src='media/Images/googlePlayBadge.svg'/></a>
          <a href={appStore}  style={{marginLeft:"50px"}}> <img src='media/Images/appStoreBadge.svg'/></a>
          </div>
         </div>
        </div>
    </div>
  )
}

export default LeftSection
