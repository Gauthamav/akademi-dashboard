export default function CurrentFoodMenuCard({foodName}) {
  return (
    <div className="w-full">
      <div className="w-full max-w-[500px] bg-[#C1BBEB] h-40 rounded-2xl mb-4"></div>
      <div className="flex flex-col gap-2">
        <h3 className="text-[#363B64] font-semibold font-base">{foodName}</h3>
        <p className="text-sm text-[#A098AE]">Lorem ipsum dolor sit amet...</p>
      </div>
    </div>
  );
}
