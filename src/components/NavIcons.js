import { BellIcon, SettingsIcon } from '@/utils/Icons';
import Image from 'next/image';
import userImage from '../assets/userImage.svg';
export default   function NavIcons({bg,className}) {
 
  return (
    <div className={`flex  ${className} md:justify-between max-w-[313px] items-center gap-3`} style={{background:bg}}>
      <div className="max-w-full w-[60px] h-[60px] bg-white shadow-[0px_20px_50px_rgba(191,21,108,0.05)]  rounded-full flex items-center justify-center">
        <BellIcon></BellIcon>
      </div>
      <div className="max-w-full w-[60px] h-[60px] bg-white shadow-[0px_20px_50px_rgba(191,21,108,0.05)]  rounded-full flex items-center justify-center">
        <SettingsIcon></SettingsIcon>
      </div>

      <div className="flex flex-col ">
        <p className="text-sm text-[#303972]">Nabila A.</p>
        <p className="text-sm text-[#A098AE]">Admin</p>
      </div>
      <Image width={60} height={60} alt="user-image" className="rounded-full" src={userImage}></Image>
    </div>
  );
}
