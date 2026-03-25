'use client';
import { useState } from 'react';
import { MessageIcon } from '@/utils/Icons';
export default function StudentContactCard({ studentName }) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="flex px-1 items-center justify-between bg-white  py-3 w-full">
      <div className="flex items-center gap-3">
        <div className="w-[48px] h-[48px]  rounded-full bg-[#C1BBEB]"></div>
        <div className="flex flex-col">
          <h3 className="text-[#303972] font-semibold text-sm">{studentName}</h3>
          <p className="text-[#A098AE] text-sm">Class VII A</p>
        </div>
      </div>
      <button className="group w-[48px] h-[48px] rounded-full border-[2px] border-[#A098AE] hover:border-none hover:bg-[#4D44B5] flex items-center justify-center">
        <MessageIcon className="group-hover:fill-white fill-[#A098AE]" />
      </button>
    </div>
  );
}
