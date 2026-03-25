import SearchBar from './SearchBar';
import { TopDownIcon, PositiveIcon } from '@/utils/Icons';
import Link from 'next/link';

export default function SecondaryNavbar({name,href}) {
  return (
    <div className="flex w-[98%] gap-5 lg:flex-row flex-col py-6 mx-auto max-w-full justify-between">
      <SearchBar></SearchBar>
      <div className="flex sm:flex-row flex-col sm:items-center gap-3">
        <button className="cursor-pointer w-[200px] max-w-full justify-center border-2 border-[#4D44B5] flex items-center gap-1.5  h-[60px]  rounded-full ">
          <p className=" text-base text-[#4D44B5]">Newest</p>
          <TopDownIcon color="#4D44B5"></TopDownIcon>
        </button>
        <Link href={`${href}`}>
          <button className="w-[200px] cursor-pointer max-w-full bg-[#4D44B5] justify-center border-2 border-[#4D44B5] flex items-center gap-3  h-[60px]  rounded-full ">
            <PositiveIcon></PositiveIcon>

            <p className=" text-base text-[#FFFFFF]">New {name}</p>
          </button>
        </Link>
      </div>
    </div>
  );
}
