function Helper() {
  return (
    <div className="h-[20px] relative shrink-0 w-full">
      <div className="absolute inset-[0.69%_61.33%_-0.69%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 99 20">
          <path d="M0 0H99V20H0V0Z" fill="var(--fill-0, #389E96)" id="Rectangle 2" />
        </svg>
      </div>
      <div className="absolute bg-[#389e96] inset-[0.69%_0_-0.69%_61.33%]" />
    </div>
  );
}

export default function Screen() {
  return (
    <div className="bg-[#f2f2f2] relative size-full" data-name="Screen 2">
      <div className="absolute bg-[#389e96] h-[62px] left-[calc(20%+6px)] rounded-[18px] top-[calc(80%+19.2px)] w-[251px]" data-name="BTN">
        <div className="absolute flex flex-col font-['Press_Start_2P:Regular',sans-serif] justify-center leading-[0] left-[125.5px] not-italic text-[30px] text-center text-white top-[31px] tracking-[8.1px] translate-x-[-50%] translate-y-[-50%] w-[251px]">
          <p className="leading-[100px]">READ</p>
        </div>
      </div>
      <div className="absolute contents left-[20%] top-[114px]">
        <div className="absolute content-stretch flex flex-col items-start justify-center left-[calc(20%+4px)] top-[calc(10%+106.4px)]">
          <div className="content-stretch flex flex-col gap-[27px] items-center relative shrink-0 w-[256px]" data-name="Hex">
            {[...Array(2).keys()].map((_, i) => (
              <div className="h-[20px] relative shrink-0 w-full">
                <div className="absolute bg-[#363636] inset-0" />
              </div>
            ))}
            <Helper />
            <div className="h-[20px] relative shrink-0 w-full" data-name="5">
              <div className="absolute bg-[#363636] inset-0" />
            </div>
            <div className="h-[20px] relative shrink-0 w-full" data-name="1">
              <div className="absolute bg-[#363636] inset-0" />
            </div>
            <Helper />
          </div>
        </div>
        <div className="absolute flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[0] left-[calc(20%+128px)] not-italic text-[36px] text-[rgba(54,54,54,0.18)] text-center top-[137px] tracking-[19.44px] translate-x-[-50%] translate-y-[-50%] w-[256px]">
          <p className="leading-[normal]">
            <span className="text-[#389e96]">0</span>
            <span className="text-[#363636]">11</span>
            <span className="text-[#389e96]">0</span>
            <span className="text-[#363636]">11</span>
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col font-['Silkscreen:Regular',sans-serif] gap-[20px] h-[242px] items-center leading-[0] left-[calc(20%+4px)] not-italic text-[30px] text-center top-[calc(50%+12px)] tracking-[1.8px] w-[256px]">
        <div className="flex flex-col justify-center leading-[1.25] relative shrink-0 text-[#363636] w-full">
          <p className="mb-0 text-[rgba(54,54,54,0.66)]">#01</p>
          <p>Dynamic</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#378f88] w-full">
          <p className="leading-[1.5]">{`>>> 1.4 >>>`}</p>
        </div>
        <div className="flex flex-col justify-center leading-[1.25] relative shrink-0 text-[#363636] w-full">
          <p className="mb-0 text-[rgba(54,54,54,0.66)]">#57</p>
          <p>conception</p>
        </div>
      </div>
      <div className="absolute flex flex-col font-['Press_Start_2P:Regular',sans-serif] justify-center leading-[0] left-[calc(50%-0.5px)] not-italic text-[24px] text-[rgba(54,54,54,0.63)] text-center text-nowrap top-[calc(100%-64px)] tracking-[6.48px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[100px]">(Reset)</p>
      </div>
    </div>
  );
}