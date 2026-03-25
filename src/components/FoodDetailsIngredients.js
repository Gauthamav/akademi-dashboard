import { ingredientsData, nutritionData } from '@/data/foodDetailsIngredientsData';
export default function FoodDetailsIngredients() {
  return (
    <div className="grid lg:grid-cols-2  gap-x-5 pl-3">
      <div className="flex flex-col gap-3">
        <h3 className="text-h3 font-bold text-[#303972]">Ingredients</h3>
        <ol className='list-disc list-inside flex flex-col gap-2'>
          {ingredientsData.map(item => (
            <li key={item.id} className="text-[#A098AE] text-left font-normal">
              {item.item}
            </li>
          ))}
        </ol>
      </div>

      <div className='flex flex-col gap-3'>
        <h3 className="text-h3 font-bold text-[#303972]">Nutrition:</h3>
        <ol className='list-disc flex flex-col gap-2 list-inside'>
          {nutritionData.map(item => (
            <li key={item.id} className="text-[#A098AE] font-normal">
              {item.item}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
