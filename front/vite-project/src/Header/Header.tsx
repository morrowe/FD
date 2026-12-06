import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { im } from '../assets/im.ts'

function Header() {

    return (
        <>
            <header className="font-montserrat sticky top-0 z-50 w-full flex flex-col items-center bg-white dark:bg-[#12141A] backdrop-blur-md">
                <div className="w-full h-[16px] sm:h-[24px]"></div>
                <div className="w-[92%] max-w-[1230px] flex flex-wrap items-center justify-between gap-[16px]">
                    <NavLink to="/home" className="text-[22px] sm:text-[24px] font-extrabold text-[#F59E3F]">F&D</NavLink>
                    <div className="flex flex-wrap items-center gap-[20px] sm:gap-[32px] lg:gap-[44px]">
                        <nav className="flex flex-wrap items-center gap-[16px] sm:gap-[28px] lg:gap-[36px] text-[15px] font-medium">
                            <NavLink to="/home" className="h-[34px] flex items-center border-b-2 border-[#F59E3F] text-[#1E212C] dark:text-white font-semibold">Home</NavLink>
                            <NavLink to="/menu" className="h-[34px] flex items-center border-b-2 border-transparent text-[#787A80] dark:text-[#A0A3AB] hover:text-[#1E212C] dark:hover:text-white">Menu</NavLink>
                            <NavLink to="/services" className="h-[34px] flex items-center border-b-2 border-transparent text-[#787A80] dark:text-[#A0A3AB] hover:text-[#1E212C] dark:hover:text-white">Services</NavLink>
                            <NavLink to="/contact" className="h-[34px] flex items-center border-b-2 border-transparent text-[#787A80] dark:text-[#A0A3AB] hover:text-[#1E212C] dark:hover:text-white">Contact</NavLink>
                        </nav>
                        <div className="flex items-center gap-[12px] sm:gap-[16px]">
                            <button className="relative w-[44px] h-[44px] rounded-full bg-[#F8F8F8] dark:bg-[#1A1D24] flex items-center justify-center cursor-pointer">
                                <img src={im.bag} alt="" className="w-[20px] h-[20px] object-contain" />
                            </button>
                            <button className="w-[104px] sm:w-[116px] h-[44px] rounded-full border border-[#F59E3F] text-[#F59E3F] text-[14px] font-bold cursor-pointer">Register</button>
                            <button className="w-[104px] sm:w-[116px] h-[44px] rounded-full bg-[#F59E3F] text-white text-[14px] font-bold cursor-pointer">Login</button>
                        </div>
                    </div>
                </div>
                <div className="w-full h-[16px] sm:h-[24px]"></div>
            </header>
        </>
    )
}

export default Header
