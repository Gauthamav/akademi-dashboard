import Navbar from '@/components/Navbar';
import FoodDetails from '@/components/FoodDetails';
import StudentComment from '@/components/StudentsComments';

export default async function FoodItem({params}) {

    const result = await params;

    const foodName = result.name.replace(/%20/g, " ");

 

 
  return (
    <div className="w-full ">
      <Navbar heading={'Food Details'} bgColor='#F3F4FF'></Navbar>
      <div className=" flex sm:flex-row sm:items-start flex-col items-center gap-5 max-w-full mt-7 w-[95%] mx-auto">
        <FoodDetails foodName={foodName}></FoodDetails>
        <StudentComment></StudentComment>
      </div>
    </div>
  );
}
