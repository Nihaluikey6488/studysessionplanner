import React, { useState } from 'react'
import Sessionform from './components/Sessionform';
import Sessionlist from './components/Sessionlist';
import Navbar from './components/Navbar';
import { SessionProvider } from './context/SessionContext';

const App = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <SessionProvider>
      <div className='min-h-screen w-full bg-[#fff] flex flex-col'>
        <Navbar toggle={toggle} setToggle={setToggle} />
        <div className='flex-1 flex justify-center items-center p-4'>
          {toggle ? <Sessionlist /> : <Sessionform />}
        </div>
      </div>
    </SessionProvider>
  )
}

export default App
