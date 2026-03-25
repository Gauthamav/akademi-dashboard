'use client';
import { useState } from 'react';
import { PhoneIcon, MessageIcon, DottedIcon } from '@/utils/Icons';

export default function StudentDataCard({ studentName, bgColor, parentName }) {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <div
      className={` ${
        isChecked && 'border-l-5 border-[#4D44B5]'
      } w-full xl:gap-2 items-center  gap-6  border-t-[0.5px] border-[#C1BBEB]    grid xl:grid-cols-[2fr_repeat(6,1fr)_0.5fr] justify-between  px-6 py-2 `}>
      <div className="flex items-center   py-5 bg-white  ">
        <div className="w-12  flex items-center justify-start">
          <button
            onClick={() => setIsChecked(!isChecked)}
            className={`w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer ${
              isChecked ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 bg-white hover:border-indigo-400'
            }`}>
            {isChecked && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        </div>

        <div className="   flex items-center gap-2">
          <div className="w-[45px] h-[45px] flex-shrink-0 rounded-full " style={{ backgroundColor: '#D4C5F9' }}></div>
          <span className="font-bold text-[#303972] 2xl:text-h4 text-base">{studentName}</span>
        </div>
      </div>

     
        <div className=" text-[#4D44B5] w-full flex xl:justify-center text-center  text-sm font-semibold">#123456789</div>

        <div className=" text-[#A098AE] w-full flex xl:justify-center text-center text-sm ">March 25, 2021</div>

        <div className=" text-[#303972] w-full flex xl:justify-end text-center pr-2 text-sm font-medium">{parentName}</div>

        <div className=" text-[#303972] w-full flex xl:justify-end  text-sm font-medium">Jakarta</div>
        <div className="flex items-center w-full xl:justify-end gap-3">
          <button className="w-9 h-9 flex items-center justify-center bg-[#C1BBEB] rounded-full transition-colors">
            <PhoneIcon color="#4D44B5"></PhoneIcon>
          </button>

          <button className="w-9 h-9 flex items-center justify-center bg-[#C1BBEB] rounded-full transition-colors">
            <MessageIcon color="#4D44B5"></MessageIcon>
          </button>
        </div>


<div className='w-full flex xl:justify-end'>

        <div
          className={`w-[80px] h-[40px] rounded-full flex items-center justify-center text-[#FFFFFF] text-sm`}
          style={{ backgroundColor: bgColor }}>
          VII A
        </div>
            </div>


      <div className='w-full flex xl:justify-end'>

        <DottedIcon></DottedIcon>
      </div>
       
   
    </div>
  );
}
