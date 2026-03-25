import { SearchIcon } from '@/utils/Icons';

export default function SearchBar() {
  return (
    <div className="w-full relative  max-w-[350px]">
      <input placeholder="Search here..." className="w-full pl-15 placeholder:text-[#A098AE] bg-[#FFFFFF]  rounded-full h-[60px]"></input>
      <div className="absolute left-5 top-5 cursor-pointer">
        <SearchIcon></SearchIcon>
      </div>
    </div>
  );
}
