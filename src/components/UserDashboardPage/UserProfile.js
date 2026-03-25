import { RedCircleRing,DottedIcon, YellowCircleRing, MessageIcon, LocationIcon, PhoneIcon } from '@/utils/Icons';

import Cover from '../StudentDetailsPage/Cover';

export default function UserProfile() {
  return (
    <div className="pt-5 rounded-xl mx-auto w-[96%] max-w-full flex pb-[40px] flex-col gap-20">
      <div>
        <Cover YellowIcon={YellowCircleRing} RedIcon={RedCircleRing}></Cover>
      

        <div className=" px-[32px] z-0 relative py-[45px] rounded-b-xl bg-[#FFFFFF] flex lg:flex-row flex-col lg:items-center  gap-8">
          <div className='flex flex-col max-w-fit w-full gap-4'>

          <h2 className="text-h2 pt-[16px] text-[#303972] max-w-fit font-bold">Nabila Azalea</h2>
          <p className="text-base text-[#303972] max-w-fit font-semibold">Admin</p>
          <div className="flex items-center gap-2">
            <div className="w-[16px] h-[20px]   flex items-center justify-center">
              <LocationIcon color="#A098AE"></LocationIcon>
            </div>
            <p className="text-base text-[#A098AE] font-normal">Jakarta, Indonesia</p>
          </div>

   

          </div>




       <div className="flex lg:flex-row flex-col  w-full lg:pt-8 lg:items-center lg:gap-15 gap-5 xl:justify-between ">
            <div className="flex flex-col gap-3">
              <p className="text-sm  text-[#A098AE] font-normal">Phone</p>
              <div className="flex items-center gap-2">
                <div className="w-[40px] h-[40px] bg-[#FB7D5B] rounded-full flex items-center justify-center">
                  <PhoneIcon color="#FFFFFF"></PhoneIcon>
                </div>
                <p className="text-base text-[#303972] font-semibold">+12 345 67890</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-sm  text-[#A098AE] font-normal">Email</p>
              <div className="flex items-center gap-2">
                <div className="w-[40px] h-[40px] bg-[#FB7D5B] rounded-full flex items-center justify-center">
                  <MessageIcon color="#FFFFFF"></MessageIcon>
                </div>
                <p className="text-base text-[#303972] font-semibold">Hope@mail.com</p>
              </div>
            </div>
          </div>



 <div className="absolute top-[32px] right-[32px]">
        <DottedIcon ></DottedIcon>
      </div>




          
        </div>

        




      </div>
    </div>
  );
}
