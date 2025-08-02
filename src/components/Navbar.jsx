import React, { useState } from 'react';
import { BsSearch } from 'react-icons/bs';
import { HiMenu, HiX } from 'react-icons/hi';
import { IoIosBrowsers } from "react-icons/io";
import { PiHouse } from "react-icons/pi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full text-white px-6 py-3 font-semibold">
      <div className="flex justify-between items-center">

        <div className="flex items-center gap-5">
          <div className="text-xl font-bold">Logo</div>

          <div className="hidden lg:flex items-center gap-4">
            <div>
              <PiHouse size={30} className="text-gray-400" />
            </div>
            <div className="flex items-center gap-3 bg-neutral-800 px-4 py-2 rounded-full">
              <BsSearch />
              <span className="text-sm">What do you want to play?</span>
              <span className="ml-10">|</span>
              <span>
                <IoIosBrowsers size={20} className="text-gray-400" />
              </span>
            </div>
          </div>

        </div>

        <div className="hidden lg:flex items-center gap-6">
          <div className="flex gap-4 text-sm">
            <div>Premium</div>
            <div>Support</div>
            <div>Download</div>
          </div>
          <div>|</div>
          <div className="flex gap-4 items-center text-sm">
            <div className="flex gap-2 items-center">
              <div>icon</div>
              <div>Install App</div>
            </div>
            <div>Sign Up</div>
            <div className="bg-white text-black rounded-full px-4 py-2">Log In</div>
          </div>
        </div>

        <div className="lg:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>

      </div>

      {isOpen && (
        <div className="lg:hidden mt-4 flex flex-col gap-4 text-sm">
          <div className="flex flex-col gap-2">
            <div>Home</div>
            <div className="flex items-center gap-3 bg-gray-600 px-4 py-2 rounded-full">
              <BsSearch />
              <span>What do you want to play?</span>
              <span className="ml-auto">|</span>
              <span>O</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div>Premium</div>
            <div>Support</div>
            <div>Download</div>
            <div className="flex gap-2 items-center">
              <div>icon</div>
              <div>Install App</div>
            </div>

            <div>Sign Up</div>
            <div className="bg-white text-black rounded-full px-4 py-2 w-fit">Log In</div>
          </div>
        </div>
      )}
      
    </nav>
  );
};

export default Navbar;
