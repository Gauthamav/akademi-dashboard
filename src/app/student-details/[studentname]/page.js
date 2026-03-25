import Navbar from '@/components/Navbar';
import Shedule from '@/components/Shedule';
import StudentDetails from '@/components/StudentDetailsPage/StudentDetails';
import { studentSheduleData } from '@/data/shedule-data';
export default async function StudentDetailsPage({ searchParams }) {
  const query = await searchParams;

  return (
    <div className="w-full h-full bg-[#F3F4FF] ">
      <Navbar heading={'Student Details'} bgColor="#F3F4FF"></Navbar>
      <div className="max-w-full grid xl:grid-cols-[5fr_2fr] grid-cols-1 gap-x-5 w-[96%] mt-5 mx-auto">
        <StudentDetails studentName={query.studentName} parentName={query.parentName}></StudentDetails>
        <Shedule data={studentSheduleData}></Shedule>
      </div>
    </div>
  );
}
