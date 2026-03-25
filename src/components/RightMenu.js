import { PositiveIcon } from '@/utils/Icons';
import StudentContactCard from './StudentContactCard';
import { unpaidStudentsData } from '@/data/unpaidStudentsData';
import RightMenuMessages from './RightMenuMessages';
import CurrentFoodMenu from './CurrentFoodMenu';
import ViewMoreButton from './ViewMoreButton';
import NavIcons from './NavIcons';

export default function RightMenu() {
  return (
    <div className="h-full grid xl:grid-cols-1  px-4 pt-[37px]   pb-5 bg-white gap-4 ">
      <NavIcons className="hidden xl:flex "></NavIcons>
      <div>
        <div className="flex px-1 items-start pt-2 justify-between">
          <div className="flex flex-col gap-1 pb-4">
            <h3 className="lg:text-h3  sm:text-lg font-bold text-[#303972]  left-3 top[24px]">Recent Students</h3>
            <p className="text-[#A098AE] font-normal 2xl:text-sm text-xs">
              You have <span className="font-semibold">456</span> students{' '}
            </p>
          </div>
          <div className="w-[45px] h-[45px] flex items-center justify-center rounded-full bg-[#4D44B5]">
            <PositiveIcon></PositiveIcon>
          </div>
        </div>
        {unpaidStudentsData.map(student => (
          <StudentContactCard key={student.id} studentName={student.name}></StudentContactCard>
        ))}
        <div className="pt-[30px]">
          <ViewMoreButton></ViewMoreButton>
        </div>
      </div>
      <div className="grid xl:grid-cols-1 gap-x-4 md:grid-cols-2 grid-cols-1">
        <div className="flex  flex-col pt-10 ">
          <RightMenuMessages></RightMenuMessages>
          <div className="pt-[30px]">
            <ViewMoreButton></ViewMoreButton>
          </div>
        </div>
        <div className="flex flex-col pt-10 ">
          <CurrentFoodMenu></CurrentFoodMenu>
          <div className="pt-[30px]">
            <ViewMoreButton></ViewMoreButton>
          </div>
        </div>
      </div>
    </div>
  );
}
