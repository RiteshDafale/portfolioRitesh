import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'; 
import Home from './Component/Home/Home';
import TopNav from './Component/Navigation/TopNav';
import LeftNav from './Component/Navigation/LeftNav';


function App() {
  return (
    <div className='bg-dark text-light'>
       {/* <TopNav/>
              <LeftNav/> */}
              <TopNav/>
     <Routes>
      <Route path="/" element={<Home/>}/>
     </Routes>
    </div>
  )
}

export default App

