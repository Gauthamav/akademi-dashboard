import EducationDetails from '@/components/AddNewTeacher/EducationDetails';
import PersonalDetails from '@/components/AddNewTeacher/PersonalDetails';
import NavIcons from '@/components/NavIcons';
import SubmitButtons from '@/components/SubmitButtons';

export default function AddNewTeacherPage() {
  return (
    <div className="w-full h-full">
      <div className="w-[95%] max-w-full pt-[40px] mx-auto flex flex-col gap-10">
        <div className=" bg-[#F3F4FF] w-full flex lg:flex-row flex-col lg:items-center justify-between">
          <h1 className="sm:text-h1 text-2xl  text-[#303972] font-bold">Add New Teacher</h1>
          <NavIcons bgColor="#F3F4FF"></NavIcons>
        </div>
        <div className="flex flex-col gap-8">
          <PersonalDetails></PersonalDetails>
          <EducationDetails></EducationDetails>
        </div>
        <SubmitButtons></SubmitButtons>
      </div>
    </div>
  );
}

