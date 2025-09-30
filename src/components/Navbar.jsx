import { Menu, X } from "lucide-react";
import { useState } from "react";


function Navbar() {

  const [nav, setNav] = useState(false)

  const handleNav = () => {
    setNav(!nav)
  }

  return (
    <>
      <div className="flex items-center justify-between h-24 max-w-[1240px] 
      mx-auto px-4 text-white">
        <h1 className="w-full text-3xl font-bold text-[#00df9a] ">REACT.</h1>
        <ul className="hidden md:flex gap-6 ">
          <li className="">Home</li>
          <li className="">Campany</li>
          <li className="">Resource</li>
          <li className="">About</li>
          <li className="">Contact</li>
        </ul>
        <div onClick={handleNav} className="block md:hidden">
          {
            nav ? <X size={20} /> : <Menu size={20} /> 
          }
        </div>
        <div className={
          nav ? 'fixed left-0 top-0 w-[60%] md:hidden border-r border-r-gray-900 h-full bg-[#000300] ease-in-out duration-500' : 'fixed left-[-100%]'} >
          <h1 className="w-full text-3xl font-bold text-[#00df9a] m-4">REACT.</h1>
          <ul className="flex flex-col gap-6 p-2border-b border-gray-600 mx-7 uppercase">
          <li className="border-b border-gray-500">Home</li>
          <li className="border-b border-gray-500">Campany</li>
          <li className="border-b border-gray-500">Resource</li>
          <li className="border-b border-gray-500">About</li>
          <li className="border-b border-gray-500">Contact</li>
        </ul>
        </div>
      </div>
    </>
  )
}

export default Navbar