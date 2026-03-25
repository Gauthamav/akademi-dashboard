import TeachersTable from '@/components/TeachersTable/TeachersTable';
import Navbar from '@/components/Navbar';
import SecondaryNavbar from '@/components/SecondaryNavbar';
import DashboardPaginationButton from '@/components/DashboardPaginationButton';
export default function Teachers() {
  return (
    <div className="w-full pb-4 ">
      <Navbar heading={'Teachers'} bgColor="#F3F4FF"></Navbar>

      <SecondaryNavbar name="Teacher" href="/teachers/add-new-teacher"></SecondaryNavbar>
      <div className=''>
        <TeachersTable></TeachersTable>
        <div className="max-w-full w-[98%] mx-auto pt-10">
          <DashboardPaginationButton></DashboardPaginationButton>
        </div>
      </div>
    </div>
  );
}
