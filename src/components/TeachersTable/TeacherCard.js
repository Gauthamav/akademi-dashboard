import { DottedIcon, MessageIcon, PhoneIcon } from '@/utils/Icons';

export default function TeacherCard({ teacherName, subject }) {
  return (
    <div className="lg:max-w-full  w-full p-[32px]  bg-white rounded-2xl  h-full relative ">
      <div className="absolute right-[32px] top-[32px]">
        <DottedIcon></DottedIcon>
      </div>
      <div className="flex flex-col w-full items-center gap-[32px] ">
        <div className="w-full flex items-center flex-col  gap-[9px]">
          <div className="2xl:w-[120px] 2xl:h-[120px] w-[100px] h-[100px] rounded-full bg-[#C1BBEB]"></div>
          <h3 className="2xl:text-h3 text-h4 text-[#303972] font-bold text-center">{teacherName}</h3>
          <p className="text-base font-normal text-[#A098AE]">{subject}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex w-[40px] rounded-full h-[40px] items-center justify-center bg-[#4D44B5]">
            <PhoneIcon color="#FFFFFF"></PhoneIcon>
          </div>
          <div className="flex  w-[40px] rounded-full h-[40px] items-center justify-center bg-[#4D44B5]">
            <MessageIcon color="#FFFFFF"></MessageIcon>
          </div>
        </div>
      </div>
    </div>
  );
}
