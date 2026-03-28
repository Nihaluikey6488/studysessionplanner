import React from 'react'

const Navbar = ({ toggle, setToggle }) => {
  return (
    <div className="w-full bg-white shadow-lg px-6">
      <div className="w-full h-20 bg-[#fff] shadow-2xl rounded-xl flex justify-between py-2 px-5 items-center mx-4 mt-4">
        <div className="flex gap-5">
          <div>
            <i className="text-3xl text-gray-400/60 ri-global-line"></i>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-xs font-bold text-[#706f6f] tracking-wide">
              Time Zone
            </h3>
            <p className="text-[10px] font-bold text-[#908f8f]">
              EST (Eastern Time)
            </p>
          </div>
        </div>
        <div className="flex gap-5">
          <div className="flex flex-col gap-1 text-right">
            <p className="text-[10px] font-bold text-[#908f8f]">UTC 05:00</p>
            <p className="text-[10px] font-bold text-[#908f8f]">1:20 PM</p>
          </div>
        </div>
      </div>
      <div className="flex justify-end p-4 uppercase text-xs tracking-widest font-medium gap-4 mx-4">
        <button
          onClick={() => setToggle(true)}
          className={`px-4 py-2 rounded transition-colors ${toggle ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
        >
          Session List
        </button>
        <button
          onClick={() => setToggle(false)}
          className={`px-4 py-2 rounded transition-colors ${!toggle ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
        >
          Add Session
        </button>
      </div>
    </div>
  )
}

export default Navbar
