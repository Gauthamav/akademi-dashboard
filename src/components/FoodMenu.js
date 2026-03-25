import FoodMenuButtons from './FoodMenuButtons';
import { foodMenuItemsData } from '@/data/foodMenuItems-data';
import FoodMenuItems from './FoodMenuItems';
import Link from 'next/link';

export default function FoodMenu() {
  return (
    <div className="w-[95%] md:p-6 p-2 max-w-full mx-auto  bg-white rounded-md">
      <div className="flex md:flex-row flex-col gap-5 w-full justify-between ">
        <h3 className="text-h3 font-bold text-[#303972]">Food Menu</h3>
        <FoodMenuButtons></FoodMenuButtons>
      </div>
      <div className="pt-5 flex flex-col gap-20 lg:gap-10">
        {foodMenuItemsData.map(item => (
        
          <Link key={item.id} href={`/food-details/${item.name}`}>
          <FoodMenuItems  name={item.name} meals={item.meals}></FoodMenuItems>
          </Link>
        ))}
      </div>
    </div>
  );
}
