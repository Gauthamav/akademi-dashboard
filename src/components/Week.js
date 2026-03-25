export default function Week({ color, week, value }) {
  return (
    <div className="flex   gap-3">
      <div className={`w-3 mt-1 h-3 bg-white border-[3px]  rounded-full`} style={{ borderColor: color }}></div>
      <div className="flex flex-col">
        <p className="xl:text-sm sm:text-xs text-xxs font-normal text-[#A098AE]">{week}</p>
        <p className="text-[#303972] xl:text-base sm:text-sm text-xs font-bold">{value}</p>
      </div>
      
    </div>
  );
}
