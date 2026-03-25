export default function MessageCard({userName,count,time,userMessage ,index ,arrLength,bgColor}) {
  return (
    <div className={ `flex cursor-pointer items-center justify-between  ${index !== arrLength && 'border-b border-[#F5F5F5]'}  bg-white   py-3`}>
      <div className="flex items-center gap-3">
        <div className="sm:w-[60px] sm:h-[60px] w-[45px] h-[45px]   rounded-full "  style={{ backgroundColor: bgColor ? bgColor : '#C1BBEB' }}></div>

        <div className="flex flex-col gap-2">
          <h3 className="text-[#303972] max-w-fit  font-semibold sm:text-base text-sm leading-tight">{userName}</h3>
          <p className="text-[#A098AE]  text-xs font-normal">{userMessage}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2 items-end">
        <p className="text-xs text-[#A098AE] text-center font-normal">{time}</p>
        { count === 0 ? '' :
        <div className="w-[24px] h-[24px] rounded-full flex items-center justify-center text-xs text-white font-normal bg-[#FB7D5B]">{count}</div>
        }

      </div>
    </div>
  );
}
