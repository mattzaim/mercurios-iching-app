export default function Frame() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[22px] pt-0 px-0 relative size-full">
      <div className="content-stretch flex flex-col gap-[27px] items-center leading-[0] not-italic relative shrink-0 text-center w-[256px]">
        <div className="flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[1.25] min-w-full relative shrink-0 text-[#363636] text-[30px] tracking-[1.8px] w-[min-content]">
          <p className="mb-0">#01</p>
          <p>Dynamic</p>
        </div>
        <div className="flex flex-col font-['Silkscreen:Regular','Noto_Sans_Symbols2:Regular',sans-serif] justify-center relative shrink-0 text-[#378f88] text-[99px] text-nowrap tracking-[10.89px]">
          <p className="leading-[100px]">䷀</p>
        </div>
        <div className="flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center relative shrink-0 text-[#363636] text-[30px] text-nowrap tracking-[27px]">
          <p className="leading-none">111111</p>
        </div>
      </div>
    </div>
  );
}