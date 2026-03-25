import { DottedIcon } from '@/utils/Icons';
import FoodDetailsChart from './FoodDetailsChart';
import FoodDetailsIngredients from './FoodDetailsIngredients';

export default function FoodDetails({foodName}) {
  return (
    <div className="max-w-[1098px] flex flex-col gap-10 relative w-[95%] p-5 mx-auto pb-20  bg-white rounded-md">
      <div className="grid w-full xl:grid-cols-[3fr_5fr] grid-cols-1 justify-center gap-8">
        <div className="max-w-[361px] h-[239px] rounded-2xl bg-[#C1BBEB]"></div>
        <div className="flex flex-col gap-4">
          <h3 className="text-[#303972] font-bold">{foodName}</h3>
          <button className="max-w-[120px] py-2 rounded-full bg-[#4D44B5] text-white text-sm">Lunch</button>
          <p className="max-w-[450px] pt-5 text-[#A098AE]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.{' '}
          </p>
        </div>
        <div className="absolute right-5 top-2 cursor-pointer">
          <DottedIcon></DottedIcon>
        </div>
      </div>
      <FoodDetailsChart></FoodDetailsChart>
      <FoodDetailsIngredients></FoodDetailsIngredients>
    </div>
  );
}
