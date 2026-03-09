function Helper() {
  return (
    <div className="h-[20px] relative shrink-0 w-full">
      <div className="absolute inset-[0.69%_61.33%_-0.69%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 99 20">
          <path d="M0 0H99V20H0V0Z" fill="var(--fill-0, #F2F2F2)" id="Rectangle 2" />
        </svg>
      </div>
      <div className="absolute bg-[#f2f2f2] inset-[0.69%_0_-0.69%_61.33%]" />
    </div>
  );
}

export default function Screen2Alt() {
  return (
    <div className="bg-[#389e96] relative size-full" data-name="Screen 2 alt">
      <div className="absolute bg-[#f2f2f2] h-[62px] left-[calc(20%+6px)] rounded-[18px] top-[calc(80%+19.2px)] w-[251px]" data-name="BTN">
        <div className="absolute flex flex-col font-['Press_Start_2P:Regular',sans-serif] justify-center leading-[0] left-[125.5px] not-italic text-[#389e96] text-[30px] text-center top-[31px] tracking-[8.1px] translate-x-[-50%] translate-y-[-50%] w-[251px]">
          <p className="leading-[100px]">READ</p>
        </div>
      </div>
      <div className="absolute contents left-[20%] top-[114px]">
        <div className="absolute content-stretch flex flex-col items-start justify-center left-[calc(20%+4px)] top-[calc(10%+106.4px)]">
          <div className="content-stretch flex flex-col gap-[27px] items-center relative shrink-0 w-[256px]" data-name="Hex">
            {[...Array(2).keys()].map((_, i) => (
              <div className="h-[20px] relative shrink-0 w-full">
                <div className="absolute bg-[rgba(255,255,255,0.5)] inset-0" />
              </div>
            ))}
            <Helper />
            <div className="h-[20px] relative shrink-0 w-full" data-name="5">
              <div className="absolute bg-[rgba(255,255,255,0.5)] inset-0" />
            </div>
            <div className="h-[20px] relative shrink-0 w-full" data-name="1">
              <div className="absolute bg-[rgba(255,255,255,0.5)] inset-0" />
            </div>
            <Helper />
          </div>
        </div>
        <div className="absolute flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[0] left-[calc(20%+128px)] not-italic text-[36px] text-[rgba(54,54,54,0.18)] text-center top-[137px] tracking-[19.44px] translate-x-[-50%] translate-y-[-50%] w-[256px]">
          <p className="leading-[normal]">
            <span className="text-[#f2f2f2]">0</span>
            <span className="text-[rgba(255,255,255,0.5)]">11</span>
            <span className="text-[#f2f2f2]">0</span>
            <span className="text-[rgba(255,255,255,0.5)]">11</span>
          </p>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col font-['Silkscreen:Regular',sans-serif] gap-[20px] h-[242px] items-center leading-[0] left-[calc(20%+4px)] not-italic text-[#f2f2f2] text-[30px] text-center top-[calc(50%+12px)] tracking-[1.8px] w-[256px]">
        <div className="flex flex-col justify-center leading-[1.25] relative shrink-0 w-full">
          <p className="mb-0 text-[rgba(242,242,242,0.5)]">#01</p>
          <p>Dynamic</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 w-full">
          <p className="leading-[1.5]">{`>>> 1.4 >>>`}</p>
        </div>
        <div className="flex flex-col justify-center leading-[1.25] relative shrink-0 w-full">
          <p className="mb-0 text-[rgba(242,242,242,0.5)]">#57</p>
          <p>conception</p>
        </div>
      </div>
      <div className="absolute flex flex-col font-['Press_Start_2P:Regular',sans-serif] justify-center leading-[0] left-1/2 not-italic text-[#f2f2f2] text-[22px] text-center text-nowrap top-[calc(90%+41.6px)] tracking-[5.94px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[100px]">{`>>RESET<<`}</p>
      </div>
      <p className="absolute font-['Silkscreen:Regular',sans-serif] leading-[0.1] left-[calc(80%+42px)] not-italic opacity-[0.66] text-[#f2f2f2] text-[66px] text-center text-nowrap top-[74px] tracking-[5.94px] translate-x-[-50%]">*</p>
    </div>
  );
}