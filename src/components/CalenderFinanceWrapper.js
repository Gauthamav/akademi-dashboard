"use client";

import Week from './Week';
import dynamic from 'next/dynamic';



const MyCalendar = dynamic(() => import('./MyCalendar'), {
  ssr: false,
});

const BarChart = dynamic(() => import("./BarChart"), { ssr: false });


export default function MyPage() {
  return (
    <div className="w-full max-w-full grid lg:grid-cols-2  gap-y-6 gap-x-3">
      <div className='max-w-full h-full'>

      <MyCalendar />
      </div>
      <div className="bg-white max-w-full h-full rounded-[20px] pt-5 px-4">
        <div className="w-full flex items-start gap-2 justify-between">
          <h3 className=" lg:text-lg text-base  2xl:text-h3 font-bold text-[#303972]">School Finance</h3>
          <div className="max-w-[250px] flex items-center gap-2">
            <Week color="#FCC43E" week="This Week " value="1.245"></Week>
            <Week color="#FB7D5B" week="Last Week " value="1.356"></Week>
          </div>
        </div>
        <div className="h-[400px] pb-5 bg-white rounded-2xl max-w-full">
          <BarChart></BarChart>
        </div>
      </div>
    </div>
  );
}
