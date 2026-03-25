'use client';

import { DottedIcon, LayerIcon, SendIcon, VideoCallIcon } from '@/utils/Icons';
import { useState } from 'react';

export default function ChatProfile() {
  const [chatArray, setChatArray] = useState([]);
  const [value, setValue] = useState('');
  const isLast = chatArray.length - 1;
  const handleClick = () => {
    if (value.trim() === '') {
      return;
    }
    setChatArray(prev => [...prev, value]);
    setValue('');
  };
  const handleChange = message => {
    setValue(message);
  };
 
  return (
    <div className="bg-white border-l lg:border-t-0 border-t-1  h-full lg:min-h-screen border-[#C1BBEB] rounded-r-[20px]">
      <div className="w-full h-[136px] md:px-6 px-3 flex items-center border-b border-[#C1BBEB] justify-between ">
        <div className="flex sm:flex-row flex-col items-start gap-3">
          <div className="sm:w-[60px] sm:h-[60px] w-[40px] h-[40px] rounded-full bg-[#C1BBEB]"></div>
          <div className="flex flex-col gap-1">
            <h4 className="lg:text-h4 text-md  font-bold text-[#303972]">Samantha WIlliam</h4>
            <p className="text-xs flex items-center gap-1 font-normal text-[#A098AE]">
              {' '}
              <span className="w-[15px] inline-block h-[15px] bg-[#4CBC9A] rounded-full "></span>Online
            </p>
          </div>
        </div>

        <div className="flex items-center   gap-5">
          <VideoCallIcon></VideoCallIcon>
          <DottedIcon></DottedIcon>
        </div>
      </div>

      <div className="w-full md:h-[700px] h-[500px] p-5 overflow-y-auto">
        <div className="w-full  py-[16px]">
          <p className="max-w-fit rounded-t-xl px-4 py-2 text-[#303972] text-base font-normal rounded-r-xl bg-[#F5F5F5]">
            Hello Nabila!
          </p>
        </div>

        <div className="w-full ">
          <p className="max-w-fit rounded-t-xl px-4 py-2 text-[#303972] text-base font-normal rounded-r-2xl bg-[#F5F5F5]">
            Hello Nabila!
          </p>
          <p className="text-xs pt-[15px] pl-1 text-[#A098AE] font-normal">12:45 PM</p>
        </div>

        {chatArray.map((chat, index) => (
          <div key={index} className="w-full flex justify-end  pb-[16px">
            <div className='flex flex-col pb-[15px]'>
              <p className="max-w-fit rounded-t-xl px-4 py-2 text-white text-base font-normal rounded-l-xl bg-[#4D44B5]">
                {chat}
              </p>
              {isLast === index ? <p className="text-xs pt-[15px] pl-1 text-[#A098AE] font-normal">12:45 PM</p> : ''}
            </div>
          </div>
        ))}
      </div>

      <div className="w-full h-[144px]  border-t border-[#C1BBEB] sm:px-4 px-2 py-3 flex items-center justify-center">
        <div className="w-full  relative">
          <input
            value={value}
            onChange={e => handleChange(e.target.value)}
            placeholder="Write your message..."
            className="w-full h-[70px] border pr-38 sm:pl-5 pl-2 border-[#A098AE] rounded-full  md:placeholder:text-sm placeholder:text-xs placeholder:text-[#A098AE]"></input>
          <div className="absolute cursor-pointer sm:right-32 right-30 top-7">
            <LayerIcon></LayerIcon>
          </div>

          <button
            onClick={handleClick}
            className="flex absolute cursor-pointer right-2 gap-2 top-3 items-center px-5 py-3  bg-[#4D44B5] rounded-full ">
            <p className="text-white sm:text-base text-sm font-semibold">Send</p>
            <SendIcon></SendIcon>
          </button>
        </div>
      </div>
    </div>
  );
}
