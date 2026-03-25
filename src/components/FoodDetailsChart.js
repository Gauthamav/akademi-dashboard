import { ArrowIcon, ChartIcon, StarIcon } from '@/utils/Icons';

export default function FoodDetailsChart() {
  return (
    <div className="grid xl:grid-cols-4 xl:gap-y-0 gap-y-10 place-items-center md:grid-cols-2  gap-x-10 w-full max-w-fit items-center justify-center ">
      <div className="flex flex-col items-center">
        <p className="text-normal text-[#A098AE]">Rating</p>
        <div className="flex  gap-2">
          <StarIcon></StarIcon>
          <p className="text-2xl font-bold  text-[#303972]">4.9</p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        <ChartIcon></ChartIcon>
        <div className="flex flex-col">
          <p className="text-2xl font-bold  text-[#303972]">1.456</p>
          <p className="text-normal  text-[#A098AE]">Total Order</p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        <ArrowIcon></ArrowIcon>
        <div className="flex flex-col">
          <p className="lg:text-2xl text-lg font-bold  text-[#303972]">26%</p>
          <p className="text-normal text-[#A098AE]">Total Order</p>
        </div>
      </div>
      <div className=" w-[60px] h-[60px] rounded-full bg-[conic-gradient(#4D44B5_0deg_180deg,#C1BBEB_180deg_360deg)] p-2">
        <div className="w-full h-full  bg-white rounded-full flex items-center justify-center text-sm font-semibold">
          50%
        </div>
      </div>
    </div>
  );
}
