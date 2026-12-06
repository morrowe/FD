import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { im } from '../assets/im.ts'

function Footer() {
    return (
        <>
            <footer className="font-montserrat w-full flex flex-col font-montserrat">
                <section className="w-full flex flex-col items-center bg-[#E4934A] text-white">
                    <div className="w-full h-[40px] md:h-[64px]"></div>
                    <div className="w-[92%] max-w-[1230px] flex flex-col lg:flex-row items-center justify-between gap-[36px] lg:gap-[60px]">
                        <div className="w-full lg:w-[46%] flex justify-center">
                            <img src={im.amico} alt="" className="w-[280px] sm:w-[360px] lg:w-[420px] object-contain" />
                        </div>
                        <div className="w-full lg:w-[50%] flex flex-col items-start gap-[16px] sm:gap-[20px]">
                            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-white leading-tight">Get more discount if <br className="hidden sm:inline" /> you order from us</h2>
                            <p className="text-[14px] sm:text-[15px] text-white/90 leading-relaxed max-w-[440px]">Join with us then you must have get a discount and get promo from us to you, enjoy and happy to order.</p>
                            <div className="w-full max-w-[460px] flex flex-col sm:flex-row items-stretch sm:items-center gap-[12px]">
                                <input type="email" placeholder="Your Email Address" className="flex-1 h-[48px] bg-white rounded-md text-[14px] text-[#1E212C] placeholder:text-[#9A9CA5] outline-none indent-[16px]" />
                                <button className="w-full sm:w-[96px] h-[48px] bg-[#232227] hover:bg-black text-white text-[14px] font-bold rounded-md transition-colors cursor-pointer shrink-0">Get</button>
                            </div>
                        </div>
                    </div>
                    <div className="w-full h-[40px] md:h-[64px]"></div>
                </section>
                <section className="w-full flex flex-col items-center bg-[#232227] dark:bg-[#0D0F14] text-white transition-colors duration-300">
                    <div className="w-full h-[48px] md:h-[72px]"></div>
                    <div className="w-[92%] max-w-[1230px] flex flex-col gap-[48px] md:gap-[64px]">
                        <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-start gap-[32px] lg:gap-[24px]">
                            <div className="col-span-2 sm:col-span-1 flex flex-col items-start gap-[20px]">
                                <NavLink to="/home" className="text-[22px] font-extrabold text-[#F59E3F]">F&D</NavLink>
                                <div className="grid grid-cols-2 gap-[12px]">
                                    <a href="" className="w-[32px] h-[32px] rounded-full bg-white text-[#232227] flex items-center justify-center text-[14px] font-bold hover:bg-[#F59E3F] hover:text-white transition-colors">f</a>
                                    <a href="" className="w-[32px] h-[32px] rounded-full bg-white text-[#232227] flex items-center justify-center text-[13px] font-bold hover:bg-[#F59E3F] hover:text-white transition-colors">ig</a>
                                    <a href="" className="w-[32px] h-[32px] rounded-full bg-white text-[#232227] flex items-center justify-center text-[13px] font-bold hover:bg-[#F59E3F] hover:text-white transition-colors">✉</a>
                                    <a href="" className="w-[32px] h-[32px] rounded-full bg-white text-[#232227] flex items-center justify-center text-[13px] font-bold hover:bg-[#F59E3F] hover:text-white transition-colors">t</a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-[16px]">
                                <h6 className="text-[15px] font-bold text-white">Our Product</h6>
                                <div className="flex flex-col gap-[12px] text-[13px] text-white/70">
                                    <a href="" className="hover:text-white transition-colors">Support</a>
                                    <a href="" className="hover:text-white transition-colors">Guide</a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-[16px]">
                                <h6 className="text-[15px] font-bold text-white">Terms & policies</h6>
                                <div className="flex flex-col gap-[12px] text-[13px] text-white/70">
                                    <a href="" className="hover:text-white transition-colors">Terms of Service</a>
                                    <a href="" className="hover:text-white transition-colors">Privacy Policy</a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-[16px]">
                                <h6 className="text-[15px] font-bold text-white">Company</h6>
                                <div className="flex flex-col gap-[12px] text-[13px] text-white/70">
                                    <NavLink to="/home" className="hover:text-white transition-colors">Home</NavLink>
                                    <NavLink to="/about" className="hover:text-white transition-colors">About Us</NavLink>
                                    <NavLink to="/contact" className="hover:text-white transition-colors">Contact Us</NavLink>
                                </div>
                            </div>
                            <div className="flex flex-col gap-[16px]">
                                <h6 className="text-[15px] font-bold text-white">Contact</h6>
                                <div className="flex flex-col gap-[12px] text-[13px] text-white/70">
                                    <p>(+62) 893912392190</p>
                                    <p className="break-all">agecnycr@gmail.com</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-[16px]">
                                <h6 className="text-[15px] font-bold text-white">Food Delivery</h6>
                                <div className="flex flex-col gap-[12px] text-[13px] text-white/70">
                                    <a href="" className="hover:text-white transition-colors">KFC Delivery</a>
                                    <a href="" className="hover:text-white transition-colors">Bungo Tanjung Delivery</a>
                                </div>
                            </div>
                        </div>
                        <div className="w-full flex justify-center text-center">
                            <p className="text-[12px] text-white/70">© NameBrand 2022 - All Rights Reserved</p>
                        </div>
                    </div>
                    <div className="w-full h-[32px] md:h-[40px]"></div>
                </section>
            </footer>
        </>
    )
}

export default Footer