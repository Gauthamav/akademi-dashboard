import Navbar from '@/components/Navbar';
import SecondaryNavbar from '@/components/SecondaryNavbar';
import StudentTable from '@/components/StudentsTable/StudentsTable';

export default function Students() {
  return (
    <div className="w-full h-full">
      <Navbar heading={'Students'} bgColor="#F3F4FF"></Navbar>
      <SecondaryNavbar name='Student' href='/students/add-new-student' ></SecondaryNavbar>
      <StudentTable ></StudentTable>
    </div>
  );
}
