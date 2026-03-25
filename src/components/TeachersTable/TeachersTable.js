import { teachersTableData } from '@/data/teachersTable-data';
import TeacherCard from './TeacherCard';
import Link from 'next/link';

export default function TeachersTable() {
  return (
    <div className="w-[98%] max-w-full mx-auto gap-x-[15px] gap-y-[35px] grid xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 xl:place-items-center place-items-center lg:place-items-center ">
      {teachersTableData.map(teacher => (
        <Link
          className="w-full flex justify-center"
          key={teacher.id}
          href={{
            pathname: `teacher-details/${teacher.name}`,
            query: {
              teacherName: teacher.name,
              subject: teacher.subject,
            },
          }}>
          <TeacherCard teacherName={teacher.name} subject={teacher.subject}></TeacherCard>
        </Link>
      ))}
    </div>
  );
}
