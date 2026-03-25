'use client';

import React from 'react';
import { useState } from 'react';
import Link from 'next/link';

import StudentDataCard from './StudentDataCard';
import { studentTableData, studentTableTitle } from '@/data/studentsTable-data';
import DashboardPaginationButton from '../DashboardPaginationButton';

export default function StudentTable() {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <div className="max-w-full rounded-[20px] w-[98%] mx-auto  bg-gray-50 min-h-screen">
      <div className="bg-white rounded-[20px]">
        <div className=" rounded-[20px] grid xl:grid-cols-[2fr_repeat(6,1fr)_0.5fr] items-center gap-y-5  px-6 py-6 gap-x-4  justify-between  bg-white border-b border-gray-100">
          <div className="flex gap-2">
            <div className="w-12 flex items-center justify-start">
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
            <div className="  text-sm font-semibold text-[#303972]">Name</div>
          </div>

          <div className="flex w-full xl:justify-center  text-sm font-semibold text-[#303972]">ID</div>

          <div className="flex w-full xl:justify-center  text-sm font-semibold text-[#303972]">Date</div>

          <div className=" flex w-full xl:justify-end text-sm font-semibold text-[#303972]">Parent Name</div>
          <div className="flex w-full xl:justify-end  text-sm font-semibold text-[#303972]">City</div>

          <div className="flex w-full xl:justify-end  text-sm xl:pr-4 font-semibold text-[#303972]">Contact</div>

          <div className="flex w-full xl:justify-center  text-sm font-semibold xl:pl-8 text-[#303972]">Grade</div>

          <div className="flex w-full xl:justify-end  text-sm font-semibold text-[#303972]">Action</div>
        </div>
        {studentTableData.map(student => (
          <Link
            href={{
              pathname: `/student-details/${student.name}`,
              query: {
                studentName: student.name,
                parentName: student.parentName,
              },
            }}
            key={student.id}>
            <StudentDataCard
              studentName={student.name}
              parentName={student.parentName}
              bgColor={student.bgColor}></StudentDataCard>
          </Link>
        ))}
        <div className="px-6 py-6 ">
          <DashboardPaginationButton></DashboardPaginationButton>
        </div>
      </div>
    </div>
  );
}
