import Navbar from '@/components/Navbar';
import Shedule from '@/components/Shedule';
import TeacherDetails from '@/components/TeacherDetailsPage/TeacherDetails';
import { teacherSheduleData } from '@/data/shedule-data';
export default async function TeacherDetailsPage({ searchParams }) {
  const query = await searchParams;

  return (
    <div className="w-full h-full pb-5 bg-[#F3F4FF] ">
      <Navbar heading={'Teacher Details'} bgColor="#F3F4FF"></Navbar>
      <div className="max-w-full  grid xl:grid-cols-[5fr_2fr] mt-5 grid-cols-1  gap-x-5 gap-y-10 h-fit  w-[98%] mx-auto">
        <TeacherDetails teacherName={query.teacherName} subject={query.subject} ></TeacherDetails>
        <Shedule data={teacherSheduleData}></Shedule>
      </div>
    </div>
  );
}
