import NavIcons from './NavIcons';
import SheduleCard from './SheduleCard';
import ViewMoreButton from './ViewMoreButton';

export default function Shedule({ data }) {
  return (
    <div className="w-full flex justify-start flex-col gap-5">
      
      

      <div className="flex flex-col gap-6">
        <div className="w-full px-4 py-6 rounded-2xl bg-white">
          <h1 className="text-h3 font-bold text-[#303972] mb-3">Schedule Details</h1>
          <p className="text-sm font-normal text-[#A098AE]">Thursday, 10th April, 2021</p>
        </div>
        {data.map(item => (
          <SheduleCard key={item.id} color={item.color} subject={item.subject} branch={item.branch}></SheduleCard>
        ))}
        <ViewMoreButton></ViewMoreButton>
      </div>
    </div>
  );
}
