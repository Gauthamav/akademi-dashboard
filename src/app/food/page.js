import Navbar from '@/components/Navbar';
import FoodDetails from '@/components/FoodDetails';
import StudentComment from '@/components/StudentsComments';
import FoodMenu from '@/components/FoodMenu';

export default function Food() {
  return (
    <div className="flex w-full bg-[#F3F4FF]">
      <div className="w-full ">
        <Navbar heading={'Food'} bgColor="#F3F4FF"></Navbar>
        <div className='mt-4'>

        <FoodMenu></FoodMenu>
        </div>
      </div>
    </div>
  );
}
