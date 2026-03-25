'use client'
import Link from 'next/link';
import Logo from './Logo';
import { sideBarData } from '@/data/sideBar-data';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
export default function Sidebar() {
  const pathName = usePathname()
  const currentUrl = pathName.split('/')[1];

  

  return (
    <div className="md:max-w-[200px] hidden sm:block xl:max-w-[300px] lg:max-w-[250px] max-w-[100px] h-full min-h-screen bg-[#4D44B5]">
      <div className="flex flex-col items-center py-[40px] gap-[8px]">
        <Logo></Logo>
        <div className="flex flex-col 2xl:pl-[40px] lg:pl-10 pl-2 py-10 items-center justify-center w-full gap-[24px]    ">
          {sideBarData.map(({ id, name, icon: Icon, href ,url}) => (
            <Link key={id}  className="w-full" href={href}>
              <button  className={`rounded-l-4xl cursor-pointer text-[#C1BBEB] ${currentUrl === url ? 'bg-[#F3F4FF] !text-[#4D44B5] ' : ''}  py-[16px] px-[24px]  w-full gap-5 hover:bg-[#F3F4FF] hover:text-[#4D44B5] flex lg:justify-start justify-center items-center`}>
                <Icon baseColor={`${currentUrl === url ? '#4D44B5' : '#C1BBEB' }`} hoverColor='#4D44B5'></Icon>
                <p className="lg:block 2xl:text-base text-sm hidden font-medium">{name}</p>
              </button>
            </Link>
          ))}
        </div>
        <p className="xl:text-sm text-xs font-bold text-[#FFFFFF] text-center py-5">Akademi - School Admission Dashboard</p>
        <p className="xl:text-sm text-xs font-normal text-center  text-[#FFFFFF]">Made with ❤️ by Peterdraw</p>
      </div> 
    </div>
  );
}
