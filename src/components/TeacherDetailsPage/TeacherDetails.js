import Cover from '../StudentDetailsPage/Cover';
import { LocationIcon, PhoneIcon, MessageIcon, RedCircleIcon, YelloCircleIcon ,DottedIcon} from '@/utils/Icons';

export default function TeacherDetails({teacherName,subject}) {
  return (
    <div className=" rounded-xl bg-[#FFFFFF]  h-full   w-full ">
      <Cover YellowIcon={YelloCircleIcon} RedIcon={RedCircleIcon}></Cover>
      <div className="p-10  pt-20 rounded-b-xl relative  flex flex-col gap-7">
        <h2 className="text-h2 text-[#303972] font-bold">{teacherName}</h2>
        <p className="text-base text-[#A098AE] font-semibold">{subject}</p>

        <div className="w-full grid xl:grid-cols-3 gap-y-5  grid-cols-1 items-center justify-between">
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
        <div className="max-w-[600px] flex flex-col gap-8">
          <h3 className="text-h3 font-bold text-[#303972]">About:</h3>
          <p className="text-base font-normal text-[#303972]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
            ea commodo consequat.{' '}
          </p>
          <h3 className="text-h3 font-bold text-[#303972]">Education:</h3>
          <div className='flex flex-col gap-5 pl-[25px]'>
            <ol className="list-disc">
              <li className="text-base font-semibold text-[#303972]">History Major, University Akademi Historia</li>
                          <p className="text-sm  pt-[9px]  font-normal text-[#A098AE]">2013-2017</p>
            </ol>

         
            <ol className="list-disc">
              <li className="text-base font-semibold text-[#303972]">Master of History, University Akademi Historia</li>
            <p className="text-sm font-normal pt-[9px]  text-[#A098AE]">2017-2020</p>
            </ol>
          </div>
          <h3 className="text-h3 font-bold text-[#303972]">Expertise:</h3>
          <p className="text-base font-normal text-[#303972]">
            World History, Philosophy, Prehistoric, Culture, Ancient
          </p>
        </div>

         <div className="absolute top-[32px] right-[32px]">
                <DottedIcon ></DottedIcon>
              </div>
        
      </div>
    </div>
  );
}
