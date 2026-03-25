'use client';
import { useState } from 'react';
import { RightArrowIcon, LeftArrowIcon } from '@/utils/Icons';

export default function DashboardPaginationButton() {
  const [currentPage, setCurrentPage] = useState(1);
  const pages = [1, 2, 3];
  return (
    <div className="flex md:flex-row flex-col items-center justify-between w-full gap-6">
      <p className="text-[#A098AE] text-xs">
        Showing <span className="text-[#363B64] font-medium">1-5</span> from{' '}
        <span className="text-[#A098AE] font-medium">100</span> data
      </p>

      <div className="flex items-center gap-2">
        <LeftArrowIcon></LeftArrowIcon>

        {pages.map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm cursor-pointer transition-colors ${
              currentPage === page
                ? 'bg-[#4D44B5] text-white'
                : 'bg-white border border-[#A098AE] text-[#A098AE]'
            }`}>
            {page}
          </button>
        ))}

        <RightArrowIcon></RightArrowIcon>
      </div>
    </div>
  );
}
