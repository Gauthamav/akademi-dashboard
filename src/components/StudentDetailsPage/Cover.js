import { CircleIcon, RedRectangleIcon, YelloRectangelIcon } from '@/utils/Icons';

export default function Cover({ RedIcon, YellowIcon }) {
  return (
    <div className="w-full rounded-t-xl relative z-50  min-h-[140px] bg-[#4D44B5]">
      <div className="absolute hidden sm:block right-56 bottom-0">
        <RedIcon></RedIcon>
      </div>
      <div className="absolute hidden sm:block bottom-0 right-10">
        <YellowIcon></YellowIcon>
      </div>
      <div className="absolute max-w-full top-8 left-4 sm:left-10">
          <div className='w-[164px] h-[164px] rounded-full bg-[#C1BBEB] border-[8px] border-[#FFFFFF]'></div>
      </div>
    </div>
  );
}
