import { CalendarIcon, ClockIcon } from '@/utils/Icons';

export default function SheduleCard({ branch, subject, color }) {
  return (
    <div
      className="flex px-6 py-5 items-center   justify-between w-full  bg-white rounded-2xl"
      style={{ borderLeft: `solid 20px ${color} ` }}>
      <div className="w-full flex flex-col gap-5">
        <div className="flex flex-col gap-4">
          <h2 className="text-lg text-[#303972] font-semibold ">{subject}</h2>
          <p className="text-[#A098AE] font-normal text-base">{branch}</p>
        </div>
        <div className="w-full flex flex-row  sm:gap-0 gap-4 sm:items-center justify-between">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <CalendarIcon color="#FB7D5B"></CalendarIcon>
              <span className="text-[#A098AE] text-sm">March 20, 2021</span>
            </div>
            <div className="flex items-center gap-3">
              <ClockIcon color="#FCC43E"></ClockIcon>
              <span className="text-[#A098AE] text-sm">09.00 - 10.00 AM</span>
            </div>
          </div>

          <div className="w-[60px] h-[60px] bg-[#C1BBEB] rounded-full flex-shrink-0 "></div>
        </div>
      </div>
    </div>
  );
}
