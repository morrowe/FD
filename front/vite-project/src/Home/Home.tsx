import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { im } from '../assets/im.ts'

function Home() {
    const [items, setItems] = useState<TrendingFoodItem[]>([]);
    const [active, setActive] = useState<number>(3);
    useEffect(() => {
        fetch('http://localhost:3000/api/trendingfood')
        .then((res) => res.json())
        .then((result: TrendingFoodItem[]) => setItems(result))
        .catch((err) => console.error(err));
    }, []);
    const prevSlide = () => {
        if (items.length === 0) return;
        setActive((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    };
    const nextSlide = () => {
        if (items.length === 0) return;
        setActive((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    };
    const getItem = (offset: number) => {
        if (items.length === 0) return null;
        const index = (active + offset + items.length) % items.length;
        return items[index];
    };

    interface TrendingFoodItem {
        id: number;
        img: string;
        name: string;
        price: string;
    }


  return (
    <>
      <main className="font-montserrat">
        <section className="w-full flex flex-col items-center bg-white dark:bg-[#12141A]">
            <div className="w-full h-[36px] md:h-[64px]"></div>
            <div className="w-[92%] max-w-[1230px] flex flex-col lg:flex-row items-center justify-between gap-[40px] lg:gap-[60px]">
                <div className="w-full lg:w-[48%] flex flex-col items-start gap-[24px] sm:gap-[32px]">
                    <h1 className="text-[36px] sm:text-[52px] lg:text-[64px] font-extrabold text-[#1E212C] dark:text-white leading-[1.12]">Don’t wanna <br /> Make you have <br /> A bad day</h1>
                    <p className="text-[15px] sm:text-[17px] text-[#787A80] dark:text-[#A0A3AB] leading-relaxed max-w-[420px]">Our job is delivering a delicious food with fast , free delivery and easy.</p>
                    <div className="w-full flex flex-wrap items-center gap-[16px] sm:gap-[20px]">
                        <button className="w-[156px] h-[52px] bg-[#EC994B] text-white text-[15px] font-bold rounded-full cursor-pointer">Order Now</button>
                        <button className="w-[168px] h-[52px] bg-white dark:bg-[#1A1D24] border border-[#E5E8ED] dark:border-[#2A2E39] rounded-full flex items-center justify-center gap-[10px] text-[15px] font-bold text-[#F59E3F] cursor-pointer">
                            <span className="w-[22px] h-[22px] rounded-full border border-[#EC994B] flex items-center justify-center text-[10px]">▸</span>
                            <span>How to order</span>
                        </button>
                    </div>
                    <div className="flex items-center gap-[12px]">
                        <div className="flex items-center">
                            <img src={im.avatar1} alt="" className="w-[48px] h-[48px] rounded-full object-cover border-2 border-white dark:border-[#12141A]" />
                            <img src={im.avatar2} alt="" className="w-[48px] h-[48px] rounded-full object-cover border-2 border-white dark:border-[#12141A] relative -left-[14px]" />
                            <img src={im.avatar3} alt="" className="w-[48px] h-[48px] rounded-full object-cover border-2 border-white dark:border-[#12141A] relative -left-[28px]" />
                        </div>
                        <div className="flex flex-col gap-[4px] relative -left-[18px]">
                            <p className="text-[15px] font-bold text-[#1E212C] dark:text-white">Customer Review</p>
                            <div className="flex items-center gap-[6px] text-[13px]">
                                <span className="text-[#EC994B]">★</span>
                                <span className="font-bold text-[#1E212C] dark:text-white">4.8</span>
                                <span className="text-[#9A9CA5]">(5k reviews)</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full lg:w-[50%] flex justify-center lg:justify-end items-center">
                    <img src={im.right} alt="" className="w-full max-w-[580px] object-contain" />
                </div>
            </div>
            <div className="w-full h-[40px] md:h-[64px]"></div>
        </section>
        <section className="w-full flex flex-col items-center bg-white dark:bg-[#12141A] border-b border-[#F2EFE9] dark:border-[#242834] transition-colors duration-300">
            <div className="w-full h-[32px] md:h-[48px]"></div>
            <div className="w-[92%] max-w-[1230px] flex flex-col items-center gap-[24px] md:gap-[32px]">
                <p className="text-[13px] font-bold tracking-widest text-[#9C9C9C]">Support by :</p>
                <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center justify-items-center gap-[24px] md:gap-[40px]">
                    <img src={im.partner1} alt="" className="max-h-[36px] transition-opacity" />
                    <img src={im.partner2} alt="" className="max-h-[36px] transition-opacity" />
                    <img src={im.partner3} alt="" className="max-h-[36px] transition-opacity" />
                    <img src={im.partner4} alt="" className="max-h-[36px] transition-opacity" />
                    <img src={im.partner5} alt="" className="max-h-[36px] transition-opacity" />
                </div>
            </div>
            <div className="w-full h-[32px] md:h-[48px]"></div>
        </section>
        <section className="w-full flex flex-col items-center bg-[#FFFDF9] dark:bg-[#12141A] transition-colors duration-300">
            <div className="w-full h-[48px] md:h-[80px]"></div>
            <div className="w-[92%] max-w-[1230px] flex flex-col items-center gap-[36px] md:gap-[56px]">
                <div className="flex flex-col items-center gap-[10px] text-center">
                    <span className="text-[13px] font-bold tracking-widest text-[#EC994B]">- Our Services -</span>
                    <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold text-[#1E212C] dark:text-white leading-tight">Our serve just for you</h2>
                </div>
                <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-[32px] lg:gap-[48px]">
                    <div className="w-full flex flex-col items-center text-center gap-[16px]">
                        <img src={im.service1} alt="" className="w-[160px] h-[140px] object-contain" />
                        <div className="w-[85%] flex flex-col items-center gap-[8px]">
                            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#1E212C] dark:text-white">Delivery Food</h3>
                            <p className="text-[14px] sm:text-[15px] text-[#787A80] dark:text-[#A0A3AB] leading-relaxed">Lorem ipsum dolor sit amet, consectetur</p>
                        </div>
                    </div>
                    <div className="w-full flex flex-col items-center text-center gap-[16px]">
                        <img src={im.service2} alt="" className="w-[160px] h-[140px] object-contain" />
                        <div className="w-[85%] flex flex-col items-center gap-[8px]">
                            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#1E212C] dark:text-white">Easy to order</h3>
                            <p className="text-[14px] sm:text-[15px] text-[#787A80] dark:text-[#A0A3AB] leading-relaxed">Lorem ipsum dolor sit amet, consectetur</p>
                        </div>
                    </div>
                    <div className="w-full flex flex-col items-center text-center gap-[16px]">
                        <img src={im.service3} alt="" className="w-[160px] h-[140px] object-contain" />
                        <div className="w-[85%] flex flex-col items-center gap-[8px]">
                            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#1E212C] dark:text-white">Fastest Delivery</h3>
                            <p className="text-[14px] sm:text-[15px] text-[#787A80] dark:text-[#A0A3AB] leading-relaxed">Lorem ipsum dolor sit amet, consectetur</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full h-[48px] md:h-[80px]"></div>
        </section>
        <section className="w-full flex flex-col items-center bg-[#FFFDF9] dark:bg-[#12141A] overflow-hidden">
          <div className="w-full h-[48px] md:h-[80px]"></div>
          <div className="w-full flex flex-col items-center gap-[36px] md:gap-[56px]">
            <div className="flex flex-col items-center gap-[8px] text-center">
              <p className="text-[12px] text-[#F59E3F] font-medium">- Popular Delivery -</p>
              <h2 className="text-[32px] sm:text-[40px] font-bold text-[#1E212C] dark:text-white leading-tight">Trending food</h2>
            </div>
            <div className="w-full flex items-center justify-center">
              <div className="flex items-center justify-center shrink-0">
                <div onClick={prevSlide} className="hidden xl:flex relative left-[18px] z-10 w-[160px] h-[220px] rounded-xl overflow-hidden bg-[#1E212C] cursor-pointer">
                  <img src={getItem(-3)?.img} alt="" className="w-full h-full object-cover" />
                </div>
                <div onClick={prevSlide} className="hidden md:flex relative left-[20px] z-20 w-[200px] h-[270px] rounded-xl overflow-hidden bg-[#1E212C] cursor-pointer">
                  <img src={getItem(-2)?.img} alt="" className="w-full h-full object-cover" />
                  <p className="absolute bottom-[12px] left-[12px] text-[14px] font-bold text-white">{getItem(-2)?.name}</p>
                </div>
                <div onClick={prevSlide} className="hidden sm:flex relative left-[24px] z-30 w-[240px] h-[330px] rounded-2xl overflow-hidden bg-[#1E212C] cursor-pointer">
                  <img src={getItem(-1)?.img} alt="" className="w-full h-full object-cover" />
                  <p className="absolute bottom-[16px] left-[16px] text-[16px] font-bold text-white">{getItem(-1)?.name}</p>
                </div>
                <div className="relative z-40 w-[300px] sm:w-[340px] lg:w-[400px] h-[380px] sm:h-[410px] lg:h-[460px] rounded-2xl overflow-hidden bg-[#1E212C]">
                  <img src={getItem(0)?.img} alt="" className="w-full h-full object-cover" />
                  <span className="absolute top-[20px] right-[20px] px-[18px] py-[6px] rounded-full border border-white/60 bg-black/30 text-[20px] font-bold text-white">{getItem(0)?.price}</span>
                  <h3 className="absolute bottom-[24px] left-[24px] text-[24px] sm:text-[28px] font-bold text-white">{getItem(0)?.name}</h3>
                </div>
                <div onClick={nextSlide} className="hidden sm:flex relative -left-[24px] z-30 w-[240px] h-[330px] rounded-2xl overflow-hidden bg-[#1E212C] cursor-pointer">
                  <img src={getItem(1)?.img} alt="" className="w-full h-full object-cover" />
                  <span className="absolute top-[16px] right-[16px] px-[14px] py-[4px] rounded-full border border-white/60 bg-black/30 text-[15px] font-bold text-white">{getItem(1)?.price}</span>
                  <p className="absolute bottom-[16px] left-[16px] text-[16px] font-bold text-white">{getItem(1)?.name}</p>
                </div>
                <div onClick={nextSlide} className="hidden md:flex relative -left-[20px] z-20 w-[200px] h-[270px] rounded-xl overflow-hidden bg-[#1E212C] cursor-pointer">
                  <img src={getItem(2)?.img} alt="" className="w-full h-full object-cover" />
                  <span className="absolute top-[12px] right-[12px] px-[10px] py-[2px] rounded-full border border-white/60 bg-black/30 text-[12px] font-bold text-white">{getItem(2)?.price}</span>
                  <p className="absolute bottom-[12px] left-[12px] text-[14px] font-bold text-white">{getItem(2)?.name}</p>
                </div>
                <div onClick={nextSlide} className="hidden xl:flex relative -left-[18px] z-10 w-[160px] h-[220px] rounded-xl overflow-hidden bg-[#1E212C] cursor-pointer">
                  <img src={getItem(3)?.img} alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-[20px]">
              <button onClick={prevSlide} className="w-[36px] h-[36px] rounded-full bg-white dark:bg-[#1E222B] border border-[#E5E8ED] dark:border-[#2A2E39] flex items-center justify-center text-[#1E212C] dark:text-white cursor-pointer">←</button>
              <div className="flex items-center gap-[10px]">
                {items.map((item, idx) => (
                  <button key={item.id} onClick={() => setActive(idx)} className={`w-[8px] h-[8px] rounded-full cursor-pointer ${active === idx ? 'bg-[#F59E3F]' : 'bg-[#D7D9DF] dark:bg-[#3A3E4A]'}`}></button>
                ))}
              </div>
              <button onClick={nextSlide} className="w-[36px] h-[36px] rounded-full bg-white dark:bg-[#1E222B] border border-[#E5E8ED] dark:border-[#2A2E39] flex items-center justify-center text-[#1E212C] dark:text-white cursor-pointer">→</button>
            </div>
          </div>
          <div className="w-full h-[48px] md:h-[80px]"></div>
        </section>
        <section className="w-full flex flex-col items-center bg-[#FFFDF9] dark:bg-[#12141A]">
            <div className="w-full h-[48px] md:h-[80px]"></div>
            <div className="w-[92%] max-w-[1230px] flex flex-col items-center gap-[36px] md:gap-[56px]">
                <div className="flex flex-col items-center gap-[8px] text-center">
                    <p className="text-[13px] font-medium text-[#F59E3F]">- What they are say -</p>
                    <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold text-[#1E212C] dark:text-white leading-tight">Comment for Food</h2>
                </div>
                <div className="relative w-full max-w-[1060px] flex flex-col lg:block items-center justify-center gap-[24px] lg:h-[440px]">
                    <div className="hidden lg:flex absolute top-[12px] left-[13%] w-[124px] h-[124px] rounded-full overflow-hidden items-center justify-center cursor-pointer">
                        <img src={im.prev} alt="" className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40"></div>
                        <span className="relative z-10 text-white text-[14px] font-medium -rotate-[30deg]">Click This</span>
                    </div>
                    <div className="w-[240px] h-[240px] sm:w-[310px] sm:h-[310px] lg:w-[340px] lg:h-[340px] lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 rounded-full overflow-hidden">
                        <img src={im.centr} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-full max-w-[440px] lg:w-auto lg:max-w-none lg:absolute lg:top-[16%] lg:right-[2%] flex flex-col sm:flex-row items-center gap-[16px]">
                        <div className="w-[88px] h-[88px] sm:w-[100px] sm:h-[100px] rounded-full overflow-hidden bg-[#D7B9D5]">
                            <img src={im.ava1} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="w-full sm:w-[310px] bg-white dark:bg-[#1A1D24] rounded-xl flex flex-col items-center">
                            <div className="w-full h-[16px]"></div>
                            <div className="w-[88%] flex flex-col gap-[4px]">
                                <h4 className="text-[16px] font-bold text-[#1E212C] dark:text-white">Bella Wish</h4>
                                <p className="text-[12px] text-[#9A9CA5]">Food Vlogger</p>
                                <p className="text-[12px] text-[#787A80] dark:text-[#D1D3D8] leading-relaxed">"All service provided is so perfect and fast, and im so happy to order from this company"</p>
                            </div>
                            <div className="w-full h-[16px]"></div>
                        </div>
                    </div>
                    <div className="w-full max-w-[440px] lg:w-auto lg:max-w-none lg:absolute lg:bottom-[8%] lg:left-[2%] flex flex-col-reverse sm:flex-row items-center gap-[16px]">
                        <div className="w-full sm:w-[310px] bg-white dark:bg-[#1A1D24] rounded-xl flex flex-col items-center">
                            <div className="w-full h-[16px]"></div>
                            <div className="w-[88%] flex flex-col gap-[4px]">
                                <h4 className="text-[16px] font-bold text-[#1E212C] dark:text-white">Smith Teen</h4>
                                <p className="text-[12px] text-[#9A9CA5]">Food Vlogger</p>
                                <p className="text-[12px] text-[#787A80] dark:text-[#D1D3D8] leading-relaxed">"All service provided is so perfect and fast, and im so happy to order from this company"</p>
                            </div>
                            <div className="w-full h-[16px]"></div>
                        </div>
                        <div className="w-[88px] h-[88px] sm:w-[100px] sm:h-[100px] rounded-full overflow-hidden bg-[#D5C3B3] shrink-0">
                            <img src={im.ava2} alt="" className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <div className="hidden lg:flex absolute bottom-[12px] right-[13%] w-[88px] h-[88px] rounded-full overflow-hidden items-center justify-center cursor-pointer">
                        <img src={im.prev2} alt="" className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40"></div>
                        <span className="relative z-10 text-white text-[12px] font-medium rotate-[30deg]">Click This</span>
                    </div>
                </div>
            </div>
            <div className="w-full h-[48px] md:h-[80px]"></div>
        </section>





      </main>
    </>
  )
}

export default Home
