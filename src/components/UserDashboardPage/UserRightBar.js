import LatestActivity from './LatestActivity';
import StoragePlanCard from './StoragePlanCard';
import { activitiesData } from '@/data/activity-data';
import NavIcons from '../NavIcons';

export default function UserRightBar() {
  return (
    <div className=" max-w-full px-[25px] pt-[37px]  w-full bg-white">
      <div className='pb-4'> 
        <NavIcons className="hidden xl:flex "></NavIcons>
      </div>
      <div className="lg:mt-0 mt-5 ">
        <StoragePlanCard></StoragePlanCard>
      </div>

      <div className=" py-5 w-full">
        <h4 className="text-h3 pb-10 text-[#303972] font-bold pt-8 pl-1">Lastest Activity</h4>
        {activitiesData.map((activity, index) => (
          <LatestActivity key={activity.id} data={activitiesData} activity={activity} index={index}></LatestActivity>
        ))}
      </div>
    </div>
  );
}
