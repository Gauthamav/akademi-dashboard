import NewStudentDetails from '@/components/AddNewStudent/NewStudentDetails';
import ParentDetails from '@/components/AddNewStudent/ParentDetails';
import NavIcons from '@/components/NavIcons';
import SubmitButtons from '@/components/SubmitButtons';

export default function AddNewStudentPage() {
  return (
    <div className="w-full h-full">
      <div className="w-[95%] max-w-full mx-auto flex flex-col gap-10">
        <div className=" bg-[#F3F4FF] w-full pt-[40px] flex pt-[] lg:flex-row flex-col lg:items-center justify-between">
          <h1 className="sm:text-h1 text-2xl  text-[#303972] font-bold">Add New Student</h1>
          <NavIcons bgColor="#F3F4FF"></NavIcons>
        </div>
        <div className="w-full flex flex-col gap-8">
          <NewStudentDetails></NewStudentDetails>
          <ParentDetails></ParentDetails>
        </div>
        <SubmitButtons></SubmitButtons>
      </div>
    </div>
  );
}
