'use client';
import { sideBarData } from '@/data/sideBar-data';
import { useState, useEffect } from 'react';
import HamburgerMenu from '../assets/burger.png';
import SearchBar from './SearchBar';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NavIcons from './NavIcons';
export default function Navbar({ heading }) {
  const pathName = usePathname();
  const currentUrl = pathName.split('/')[1];

  const [isClicked, setIsClicked] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [bgColor, setBgColor] = useState('');

  useEffect(() => {
    if (currentUrl === 'students' || currentUrl === 'teachers') {
      setIsHidden(true);
    }
    if (currentUrl === 'user-dashboard' || currentUrl === '') {
      setBgColor('#FFFFFF');
    }
  }, [currentUrl]);

  const handleHamburgerMenu = () => {
    setIsClicked(!isClicked);
  };

  return (
    <div className="w-[98%] mx-auto max-w-full h-auto pt-4  flex md:flex-row flex-col pt-[37px]  gap-4 lg:items-center ">
      <div className="flex lg:items-center lg:flex-row flex-col  justify-between gap-8  max-w-full w-full">
        <div className="flex items-center w-full justify-between">
          <h1 className="max-w-fit 2xl:text-h1 text-h2 font-bold text-[#303972]">{heading}</h1>

          <button onClick={handleHamburgerMenu} className="sm:hidden overflow-hidden cursor-pointer z-50">
            <Image src={HamburgerMenu} alt="Hamburger-menu" width={35} height={35}></Image>
          </button>
        </div>

        {!isHidden ? <SearchBar></SearchBar> : ''}
      </div>
      {currentUrl === 'user-dashboard'  || currentUrl === '' ? (
        <NavIcons className="xl:hidden w-full max-w-[300px]  flex"></NavIcons>
      ) : (
        <div className="w-full max-w-[313px]">
          {' '}
          <NavIcons></NavIcons>{' '}
        </div>
      )}

      {isClicked && (
        <div className=" bg-[#4D44B5] sm:hidden grid items-center justify-center  grid-cols-1 place-items-center overflow-x-hidden inset-0 z-45  fixed pt-20  overflow-auto  w-full  flex-col gap-5">
          {sideBarData.map(({ id, name, icon: Icon, href, url }) => (
            <Link key={id} href={href}>
          <button  className={`rounded-lg cursor-pointer text-[#C1BBEB] ${currentUrl === url ? 'bg-[#F3F4FF] !text-[#4D44B5] ' : ''}  py-[16px] px-[24px]  w-full gap-5 hover:bg-[#F3F4FF] hover:text-[#4D44B5] flex lg:justify-start justify-center items-center`}>
                <Icon baseColor={`${currentUrl === url ? '#4D44B5' : '#C1BBEB' }`} hoverColor='#4D44B5'></Icon>
                <p className="lg:block 2xl:text-base text-sm font-medium">{name}</p>
              </button>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}


