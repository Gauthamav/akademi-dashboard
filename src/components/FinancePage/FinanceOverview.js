import { GraphIcon, HandIcon, StudentIcon, TeacherIcon } from '@/utils/Icons';

export default function FinanceOverview() {
  return (
    <div className="xs:w-[96%] w-[90%] max-w-full pt-6 mx-auto  gap-x-4 gap-y-5 h-full grid grid-cols-1 lg:grid-cols-[1.7fr_1.7fr_3fr] sm:grid-cols-3 place-items-center">
      <div className="flex xl:flex-row h-full flex-col items-center 2xl:max-w-[360px]  lg:max-w-[300px] max-w-[360px]  justify-center gap-5    w-full  sm:py-0 py-5    rounded-xl bg-white">
        <div className="bg-[#4D44B5] md:w-[72px] md:h-[72px] w-[60px] h-[60px] flex items-center justify-center rounded-full">
          <StudentIcon color="#FFFFFF"></StudentIcon>
        </div>
        <div className="flex custom flex-col items-center gap-1">
          <p className="text-[#A098AE] text-sm font-normal text-center">Total Students</p>
          <h1 className="md:text-h1 text-xl font-bold text-[#303972] ">932</h1>
          <p className="text-[#A098AE] text-sm text-center font-medium">
            <span className="text-sm text-center font-normal text-green-400">+10% </span>than last month
          </p>
        </div>
      </div>

      <div className="flex xl:flex-row  h-full flex-col items-center   2xl:max-w-[360px]  lg:max-w-[300px] max-w-[360px]    justify-center gap-5 px-1  w-full sm:py-0 py-5     rounded-xl bg-white">
        <div className="bg-[#FB7D5B]  flex items-center justify-center md:w-[72px] md:h-[72px] w-[60px] h-[60px] rounded-full">
          <TeacherIcon color={'#FFFFFF'}></TeacherIcon>
        </div>

        <div className="flex flex-col items-center gap-1">
          <p className="text-[#A098AE] text-sm font-normal text-center">Total Teachers</p>
          <h1 className="md:text-h1 text-xl font-bold text-[#303972] ">932</h1>
          <p className="text-[#A098AE] text-sm text-center font-medium">
            <span className="text-sm text-center font-normal text-[#FB7D5B]">-0.5% </span>than last month
          </p>
        </div>
      </div>
      <div className="flex xl:flex-row flex-col items-center justify-around sm:max-w-[675px]  py-3 lg:max-w-full max-w-[360px] w-full gap-5 px-4 py-2 rounded-xl bg-white">
        <div className="bg-[#FCC43E] flex-shrink-0 flex items-center justify-center md:w-[72px] md:h-[72px] w-[60px] h-[60px] rounded-full">
          <HandIcon color={'#FFFFFF'}></HandIcon>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-[#A098AE] text-sm font-normal text-center">School Balance</p>
          <h1 className="md:text-h1 text-xl font-bold text-[#303972] ">$123,456</h1>
          <p className="text-[#A098AE] text-sm text-center font-medium">
            <span className="text-sm text-center font-normal text-green-400">-23% </span>than last month
          </p>
        </div>

        <div className="max-w-full ">
          <GraphIcon></GraphIcon>
        </div>
      </div>
    </div>
  );
}
