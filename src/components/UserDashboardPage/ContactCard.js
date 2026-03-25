import { MessageIcon } from '@/utils/Icons';
export default function ContactCard({ userName }) {
  return (
    <div className="flex items-center justify-between  bg-white   py-3">
      <div className="flex items-center gap-3">
        <div className="sm:w-[60px] sm:h-[60px] w-[45px] h-[45px] rounded-full bg-[#C1BBEB]"></div>

        <div>
          <h3 className="text-[#303972] font-semibold text-base leading-tight">{userName}</h3>
          <p className="text-[#A098AE] text-sm font-normal">Class VII-A</p>
        </div>
      </div>
      <button className="group w-[48px] h-[48px] rounded-full border-[2px] border-[#A098AE] hover:border-none hover:bg-[#4D44B5] flex items-center justify-center">
        <MessageIcon className="group-hover:fill-white fill-[#A098AE]" />
      </button>
    </div>
  );
}
