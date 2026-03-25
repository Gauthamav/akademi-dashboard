'use client'
import { RatingArrow } from '@/utils/Icons';
import { usePathname } from 'next/navigation';

export default function PaymentCard({ status, color}) {
  const pathName = usePathname()
  
 

  return (
    <div className={`grid  ${pathName !== '/finance' ? 'sm:grid-cols-[1.5fr_1fr_1fr_1fr]' : 'xs:grid-cols-[2fr_1fr_1fr]'}  gap-x-2 gap-y-5 justify-between items-center md:place-items-center bg-white  w-full`}>
      <div className="flex xs:flex-row flex-col xs:items-center gap-3 w-full md:justify-center xl:justify-start">
        <div className="bg-[#EF5350] rounded-full  flex items-center justify-center 2xl:w-[56px] 2xl:h-[56px] w-[40px] h-[40px]">
          <RatingArrow color="#FFFFFF"></RatingArrow>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[#303972] font-semibold 2xl:text-base xl:text-sm  text-base">#123456789</span>
          {pathName === '/finance' && <p className="text-[#A098AE] 2xl:text-sm xl:text-xxs text-sm font-normal">2 March 2021, 13:45 PM</p>}
        </div>
      </div>

      {pathName === '/finance' ? '' : <p className="text-[#A098AE] text-sm font-normal">2 March 2021, 13:45 PM</p>}

      <p className="text-[#303972] font-semibold 2xl:text-base xl:text-sm  text-base">$ 50,036</p>

      <p className="font-semibold 2xl:text-base xl:text-sm  text-base" style={{ color: color }}>
        {status}
      </p>
    </div>
  );
}
