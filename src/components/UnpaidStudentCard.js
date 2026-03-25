'use client';

import { UnpaidStudentIcon, PrinterIcon, DottedIcon } from '@/utils/Icons';
import { usePathname } from 'next/navigation';
export default function UnpaidStudentCard({ studentName }) {
  const pathName = usePathname();

  return (
    <div className="grid grid-cols-2 xs:grid-cols-[2.5fr_repeat(3,1fr)_0.5fr]   gap-x-2  gap-y-6 items-center justify-between py-4   bg-white  w-full ">
      <div className="flex  items-center gap-3">
        <div className="lg:w-14 lg:h-14 w-8 h-8 rounded-full bg-[#C1BBEB] "></div>

        <h2 className="text-[#303972] font-semibold max-w-fit text-left lg:text-lg md:text-sm text-xs">
          {studentName}
        </h2>
      </div>

      <p className="text-[#4D44B5] max-w-fit font-medium text-center  md:text-sm  sm:text-xs  text-xxs ">
        ID 123456789{' '}
      </p>

      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center ">
          <UnpaidStudentIcon></UnpaidStudentIcon>
        </div>

        <div className="">
          <p className="text-[#A098AE] text-xxs sm:text-xs">Class</p>
          <p className="text-[#303972] font-semibold text-xxs sm:text-xs">VII A</p>
        </div>
      </div>

      <p className="text-[#303972] font-bold sm:text-xs text-xxs md:text-sm lg:text-lg 2xl:text-xl">$ 50,036</p>

      <div className="flex items-center lg:justify-end gap-5 ">
        {pathName !== '/finance' && (
          <button>
            <PrinterIcon></PrinterIcon>
          </button>
        )}

        <button>
          <DottedIcon></DottedIcon>
        </button>
      </div>
    </div>
  );
}
