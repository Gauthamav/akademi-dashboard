'use client';

import { useState } from 'react';

export default function EducationDetails() {
  const [university, setUniversity] = useState('');
  const [degree, setDegree] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [city, setCity] = useState('');

  return (
    <div className="bg-white rounded-bl-[16px] rounded-br-[16px]  pb-10">
      <div className="bg-[#4D44B5] text-white px-6 py-4 rounded-t-[16px]">
        <h2 className="text-xl font-semibold">Education</h2>
      </div>

      <form className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-3">
            <label className="font-semibold text-base text-[#303972]">
              University <span className="text-[#303972]">*</span>
            </label>
            <input
              type="text"
              placeholder="University Akademi Historia"
              value={university}
              maxLength={50}
              onChange={e => {
                const inputUniversity = e.target.value.replace(/[^A-Za-z ]/g, '');
                setUniversity(inputUniversity);
              }}
              className="w-full border border-[#C1BBEB] rounded-md px-3 py-2 
                         placeholder:text-xs placeholder:text-[#A098AE] "
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="font-semibold text-base text-[#303972]">
              Degree <span className="text-[#303972]">*</span>
            </label>
            <input
              type="text"
              placeholder="History Major"
              value={degree}
              maxLength={50}
              onChange={e => {
                const inputDegree = e.target.value.replace(/[^A-Za-z ]/g, '');
                setDegree(inputDegree);
              }}
              className="w-full border border-[#C1BBEB] rounded-md px-3 py-2 
                         placeholder:text-xs placeholder:text-[#A098AE] "
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="font-semibold text-base text-[#303972]">
              Start & End Date <span className="text-[#303972]">*</span>
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="September 2013"
                value={startDate}
                maxLength={20}
                onChange={e => {
                  const inputStartDate = e.target.value.replace(/[^A-Za-z0-9 ]/g, '');
                  setStartDate(inputStartDate);
                }}
                className="w-full border border-[#C1BBEB] rounded-md px-3 py-2 
                           placeholder:text-xs placeholder:text-[#A098AE] "
              />
              <input
                type="text"
                placeholder="September 2017"
                value={endDate}
                maxLength={20}
                onChange={e => {
                  const inputEndDate = e.target.value.replace(/[^A-Za-z0-9 ]/g, '');
                  setEndDate(inputEndDate);
                }}
                className="w-full border border-[#C1BBEB] rounded-md px-3 py-2 
                           placeholder:text-xs placeholder:text-[#A098AE] "
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className="font-semibold text-base text-[#303972]">
              City <span className="text-[#303972]">*</span>
            </label>
            <input
              type="text"
              placeholder="Yogyakarta, Indonesia"
              value={city}
              maxLength={40}
              onChange={e => {
                const inputCity = e.target.value.replace(/[^A-Za-z ]/g, '');
                setCity(inputCity);
              }}
              className="w-full border border-[#C1BBEB] rounded-md px-3 py-2 
                         placeholder:text-xs placeholder:text-[#A098AE] "
            />
          </div>
        </div>
      </form>
    </div>
  );
}

/[^A-Za-z0-9 ]/g, '';
