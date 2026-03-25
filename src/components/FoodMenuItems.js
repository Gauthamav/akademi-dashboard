import { ChartIcon, StarIcon, ArrowIcon } from '@/utils/Icons';

export default function FoodMenuItems({name , meals}) {
  return (
    <div className="grid lg:grid-cols-[2fr_3fr] grid-cols-1 w-full items-center gap-x-4">
      <div className="w-full grid gap-x-4 md:grid-cols-[2fr_3fr] md:gap gap-y-4">
        <div className="max-w-[150px] h-[150px] rounded-2xl bg-[#C1BBEB]"></div>
        <div className="flex flex-col gap-5 h-full sm:pb-0 pb-5 justify-start ">
          <button className="max-w-[120px] py-2 rounded-full bg-[#4D44B5] text-white text-sm">{meals}</button>
          <h3 className="text-[#303972] xl:text-h3 sm:text-lg text-base  font-bold">{name}</h3>
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr_2fr_1fr_1fr] grid-cols-2 items-center w-full justify-start gap-4">
        <div className="flex items-center justify-self-center gap-1">
          <StarIcon></StarIcon>
          <p className="lg:text-2xl text-lg font-bold  text-[#303972]">4.9</p>
        </div> 
        <div className="flex items-center w-full justify-center gap-5">
          <ChartIcon></ChartIcon>
          <div className="flex flex-col">
            <p className="lg:text-2xl text-lg  font-bold  text-[#303972]">1.456</p>
            <p className="lg:text-normal text-sm  text-[#A098AE]">Total Order</p>
          </div>
        </div>

        <div className="flex items-center justify-self-center gap-5">
          <ArrowIcon></ArrowIcon>
          <div className="flex flex-col">
            <p className="lg:text-2xl text-lg  font-bold  text-[#303972]">26%</p>
            <p className=" lg:text-normal text-sm text-[#A098AE]">Total Order</p>
          </div>
        </div>

        <div className=" w-[60px] justify-self-center h-[60px] rounded-full bg-[conic-gradient(#4D44B5_0deg_180deg,#C1BBEB_180deg_360deg)] p-2">
          <div className="w-full h-full  bg-white rounded-full flex items-center justify-center text-sm font-semibold">
            50%
          </div>
        </div>
      </div>
    </div>
  );
}
