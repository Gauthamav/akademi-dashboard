export default function ChatMessage({studentName}) {
  return (
    <div className="w-full bg-white ">
      <div className="flex items-start justify-between gap-3 border-b  p-2 border-[#A098AE]">
        <div className="flex items-center gap-3">
          <div className="w-10 bg-[#C1BBEB] flex-shrink-0 h-10 rounded-full "></div>

          <div className="">
            <h3 className="text-[#303972] font-semibold 2xl:text-sm w-fit  text-sm">{studentName}</h3>
            <p className="2xl:text-sm text-xs truncate text-[#A098AE]">Lorem ipsum dolor sit amet...</p>
          </div>
        </div>

        <span className="text-sm text-[#A098AE] ">12:45 PM</span>
      </div>
    </div>
  );
}
