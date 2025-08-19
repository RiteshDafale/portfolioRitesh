import React from 'react'
import TopNav from '../Navigation/TopNav'
import LeftNav from '../Navigation/LeftNav'
import FirstSession from '../FirstSession/FirstSession'

function Home() {
  // height:"100vh",
  return (
    <div className='d-flex' style={{backgroundColor:""}}>    
       <LeftNav/>   
        <FirstSession/>
    </div>
  )
}

export default Home
