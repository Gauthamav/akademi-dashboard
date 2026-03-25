import { activitiesData,activitiesDataYesterday } from '@/data/activity-data';
import TimeLineCard from './TimelineCard';
export default function TimeLine() {
  return (
    <div className="w-[95%] rounded-xl mx-auto mt-10 max-w-full h-full bg-white pb-20">
      <div className='sm:px-5 py-5 w-full'>
        <h4 className="text-h4 pb-10 text-[#303972] font-bold pt-4 pl-4">Today</h4>
        {activitiesData.map((activity, index) => (
          <TimeLineCard key={activity.id} data={activitiesData} activity={activity} index={index}></TimeLineCard>
        ))}
      </div>
      <div className='sm:px-5 py-5 w-full'>
         <h4 className="text-h4 pb-10 text-[#303972] font-bold pt-4 pl-4">Yesterday</h4>
        {activitiesDataYesterday.map((activity, index) => (
          <TimeLineCard key={activity.id} data={activitiesDataYesterday} activity={activity} index={index}></TimeLineCard>
        ))}

      </div>
    </div>
  );
}
