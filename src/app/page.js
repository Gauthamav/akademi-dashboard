import CalendarFinanceWrapper from '@/components/CalenderFinanceWrapper';
import DashboardOverview from '@/components/DashboardOverview';
import Navbar from '@/components/Navbar';
import RightMenu from '@/components/RightMenu';
import SchoolPerformance from '@/components/SchoolPerformance';
import UnpaidStudentDetails from '@/components/UnpaidStudentsDetails';

export default function Home() {
  return (
    <div className="w-full h-full bg-[#F3F4FF] ">

      <div className="w-[99%] max-w-full flex xl:flex-row flex-col gap-3 mx-auto xl:mx-0 xl:ml-auto">
        <div className=" flex flex-col gap-5 max-w-full">
          <Navbar heading={'Dashboard'} ></Navbar>
          <DashboardOverview></DashboardOverview>
          <SchoolPerformance></SchoolPerformance>
          <CalendarFinanceWrapper></CalendarFinanceWrapper>
          <UnpaidStudentDetails></UnpaidStudentDetails>
        </div>

        <div className="xl:max-w-[350px]  h-full w-full  ">
          <RightMenu></RightMenu>
        </div>
      </div>
    </div>
  );
}
