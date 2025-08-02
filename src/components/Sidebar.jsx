import React from 'react'
import { TiPlus } from "react-icons/ti";
import { SlGlobe } from "react-icons/sl";

const Sidebar = () => {
  return (
    <div className='bg-neutral-900 text-white p-4 m-2 rounded-lg'>
        <div>
            <div className='flex items-center justify-between mb-5'>
                <div className='text-lg font-bold'>
                    Your Library
                </div>
                <div>
                    <TiPlus />
                </div>
            </div>
            <div className='flex flex-col space-y-4'>
                <div className='bg-neutral-800 p-5 rounded-lg'>
                    <div>
                        Create your first playlist
                    </div>
                    <div>
                        It's easy, we'll help you
                    </div>
                    <div className='mt-2 bg-white text-black rounded-full px-4 py-2 text-center flex items-center justify-center gap-2'>
                        Create playlist
                    </div>
                </div>
                <div className='bg-neutral-800 p-5 rounded-lg'>
                    <div>
                        Let's find podcasts to follow
                    </div>
                    <div>
                        We'll keep you updated
                    </div>
                    <div className='mt-2 bg-white text-black rounded-full px-4 py-2 text-center flex items-center justify-center gap-2'>
                        Browse podcasts
                    </div>
                </div>
            </div>
        </div>
        <div className='mt-20 flex-col space-y-2 pr-5 p-2'>
            <div className='text-white text-opacity-50 text-xs flex gap-3'>
                <div>Legal</div>
                <div>Safety & Privacy Center</div>
                <div>Privacy Policy</div>
                <div>Cookies</div>
            </div>
            <div className='text-white text-opacity-50 text-xs flex gap-3'>
                <div>About Ads</div>
                <div>Accessibility</div>
            </div>
            <div className='text-white text-sm flex gap-3'>Cookies</div>
        </div>
        <div className='my-5 mx-2 text-white'>
            <div className='flex gap-2 items-center border-2 border-gray-500 rounded-full px-2 py-1 w-1/3 '>
                <div><SlGlobe size={16}/></div>
                <div className='text-base'>English</div>
            </div>
        </div>
    </div>
  )
}

export default Sidebar