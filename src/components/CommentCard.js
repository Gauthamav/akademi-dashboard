import { QuoteIcon } from '@/utils/Icons';

export default function CommentCard() {
  return (
    <div className="w-full flex flex-col justify-center  gap-5 rounded-2xl px-5 py-8 bg-[#FFFFFF]">
      <QuoteIcon></QuoteIcon>
      <p className="text-sm text-[#363B64] font-normal">
        Sed eligendi facere repellendus. Ipsam ipsam incidunt minima harum tenetur.
      </p>
      <div className="flex items-center gap-2">
        <div className="w-[50px] rounded-full h-[50px]  bg-[#C1BBEB]"></div>
        <div className="flex flex-col">
          <p className="font-semibold text-[#303972]">Samantha W.</p>
          <p className="font-normal text-sm text-[#A098AE]">5 days ago</p>
        </div>
      </div>
    </div>
  );
}
