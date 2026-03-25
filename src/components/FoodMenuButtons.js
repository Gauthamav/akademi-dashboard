'use client';
import { useState } from 'react';
import { foodMenuButtonsData } from '@/data/foodMenuButtons-data';

export default function FoodMenuButtons() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleIndex = index => {
    setCurrentIndex(index);
   
  };
  return (
    <div className="max-w-[470px] md:px-4 md:gap-4 gap-2 items-start flex h-[36px] border-b-2 border-b-[#C1BBEB]">
      {foodMenuButtonsData.map((item, index) => (
        <button
          onClick={() => {
            handleIndex(index);
          }}
          key={item.id}
          className={`cursor-pointer md:pb-3 md:px-2 text-xs md:text-sm font-semibold ${currentIndex === index ? 'border-b-4 border-b-[#4D44B5] text-[#4D44B5]' : 'border-none text-[#A098AE]'}  `}>
          {item.name}
        </button>
      ))}
      
    </div>
  );
}
