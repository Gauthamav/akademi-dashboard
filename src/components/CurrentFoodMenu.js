import { foodMenuItemsData } from '@/data/foodMenuItems-data';
import CurrentFoodMenuCard from './CurrentFoodMenuCard';

export default function CurrentFoodMenu() {
  return (
    <div className="flex flex-col gap-4 ">
      <h3 className="2xl:text-h3 text-xl font-bold text-[#303972]  ">Current Foods Menu</h3>
      {foodMenuItemsData.slice(0, 3).map(item => (
        <CurrentFoodMenuCard key={item.id} foodName={item.name}></CurrentFoodMenuCard>
      ))}
    </div>
  );
}
