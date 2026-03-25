import { studentDetailsData } from '@/data/studentsDetails-data';
import Cover from './Cover';
import { LocationIcon, MessageIcon, PhoneIcon, DottedIcon, YelloRectangelIcon, RedRectangleIcon, UserIconWhite } from '@/utils/Icons';
import PaymentHistory from './PaymentHistory';

export default function StudentDetails({ studentName, parentName }) {
  return (
    <div className=" rounded-xl  w-full flex pb-20 flex-col gap-20">
      <div>
        <Cover YellowIcon={YelloRectangelIcon}  RedIcon={RedRectangleIcon}></Cover>
        <div className="p-10 pt-20 rounded-xl relative bg-[#FFFFFF] flex flex-col gap-5">
          <h2 className="text-h2 text-[#303972] font-bold">{studentName}</h2>
          <p className="text-base text-[#A098AE] font-semibold">Student</p>

          <ul className="grid w-full xl:grid-cols-4 gap-y-4 sm:grid-cols-2 grid-cols-1 justify-between items-center">
            {studentDetailsData.map(student => (
              <li key={student.id} className="text-sm  text-[#A098AE] font-normal">
                {student.name}
              </li>
            ))}
          </ul>
          <div className="w-full grid xl:grid-cols-4 gap-y-5 sm:grid-cols-2 grid-cols-1 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-[40px] h-[40px] bg-[#FB7D5B] rounded-full flex items-center justify-center">
                <UserIconWhite color="#FFFFFF"></UserIconWhite>
              </div>
              <p className="text-base text-[#303972] font-semibold">{parentName}</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-[40px] h-[40px] bg-[#FB7D5B] rounded-full flex items-center justify-center">
                <LocationIcon color="#FFFFFF"></LocationIcon>
              </div>
              <p className="text-base text-[#303972] font-semibold">Jakarta, Indonesia</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-[40px] h-[40px] bg-[#FB7D5B] rounded-full flex items-center justify-center">
                <PhoneIcon color="#FFFFFF"></PhoneIcon>
              </div>
              <p className="text-base text-[#303972] font-semibold">+12 345 6789 0</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-[40px] h-[40px] bg-[#FB7D5B] rounded-full flex items-center justify-center">
                <MessageIcon color="#FFFFFF"></MessageIcon>
              </div>
              <p className="text-base text-[#303972] font-semibold">Hope@mail.com</p>
            </div>
          </div>

                   <div className="absolute top-[32px] right-[32px]">
                          <DottedIcon ></DottedIcon>
                        </div>


        </div>
      </div>
      <PaymentHistory heading={'Payment History'}></PaymentHistory>
    </div>
  );
}
