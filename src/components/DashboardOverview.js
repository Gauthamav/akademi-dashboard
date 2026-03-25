import { dashboardOverviewData } from '@/data/dashBoard0verview-data';

export default function DashboardOverview() {
  return (
    <div className=" w-full  mt-3  items-center justify-between gap-5 bg-white rounded-xl ">
    
    <div className='max-w-full items-center  justify-between grid xl:grid-cols-4 gap-y-5 grid-cols-2  2xl:px-[45px] 2xl:py-[45px]  px-[30px] py-[45px]    '>

      {dashboardOverviewData.map(({ name, id, icon: Icon, number, bg }) => (
        <div key={id} className="flex justify-center  items-center gap-[25px]">
          <div
            className={`flex items-center rounded-full justify-center md:w-[72px] md:h-[72px] w-[50px] h-[50px]`}
            style={{ backgroundColor: bg }}>
            <Icon color="#FFFFFF"></Icon>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[#A098AE] xl:text-base text-sm font-normal">{name}</p>
            <h1 className="2xl:text-h1 text-xl font-bold text-[#303972]">{number}</h1>
          </div>
        </div>
      ))}
      </div>


    </div>
  );
}
