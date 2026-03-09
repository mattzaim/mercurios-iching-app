function Frame13Helper() {
  return (
    <div style={{ "--transform-inner-width": "27.515625", "--transform-inner-height": "35.984375" } as React.CSSProperties} className="flex h-[27px] items-center justify-center relative shrink-0 w-[36px]">
      <div className="flex-none rotate-[90deg]">
        <div className="flex flex-col font-['Silkscreen:Bold',sans-serif] justify-center leading-[0] not-italic relative text-[#389e96] text-[36px] text-center text-nowrap tracking-[6.48px]">
          <p className="leading-none">{`>`}</p>
        </div>
      </div>
    </div>
  );
}
type HelperProps = {
  text: string;
  text1: string;
  text2: string;
  text3: string;
};

function Helper({ text, text1, text2, text3 }: HelperProps) {
  return (
    <div className="content-stretch flex gap-[35px] items-center leading-[0] not-italic relative shrink-0 w-full">
      <div className="flex flex-col font-['Silkscreen:Regular','Noto_Sans_Symbols2:Regular',sans-serif] h-[100px] justify-end relative shrink-0 text-[#389e96] text-[111px] text-center w-[104px]">
        <p className="leading-none">{text}</p>
      </div>
      <div className="font-['Silkscreen:Regular',sans-serif] leading-[1.25] relative shrink-0 text-[#363636] text-[30px] text-nowrap tracking-[1.8px]">
        <p className="mb-0 text-[rgba(54,54,54,0.66)]">{text1}</p>
        <p className="mb-0">{text2}</p>
        <p className="text-[rgba(54,54,54,0.66)]">{text3}</p>
      </div>
    </div>
  );
}

export default function Screen() {
  return (
    <div className="bg-[#f2f2f2] content-stretch flex flex-col gap-[36px] items-center pb-[57px] pt-[114px] px-[86px] relative size-full" data-name="Screen 3">
      <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[374px]">
        <Helper text="䷀" text1="#01" text2="Dynamic" text3="111111" />
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363636] text-[22px] text-justify tracking-[0.88px] w-[374px]">
        <p className="leading-[1.5]">“The movement of heaven is full of power. The Superior One make themselves strong and untiring.”</p>
      </div>
      <div className="flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#378f88] text-[30px] tracking-[0.6px] w-[374px]">
        <p className="leading-[1.5]">Line 1————————</p>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363636] text-[22px] text-justify tracking-[0.66px] w-[374px]">
        <p className="leading-[1.5]">“The dragon lying hid in the deep. Not in the time for active doing.”</p>
      </div>
      <div className="flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#378f88] text-[30px] tracking-[0.6px] w-[374px]">
        <p className="leading-[1.5]">Line 4————————</p>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363636] text-[22px] text-justify tracking-[0.66px] w-[374px]">
        <p className="leading-[1.5]">“The dragon soaring in the sky. It will be advantageous to meet The Great One.”</p>
      </div>
      <div className="content-stretch flex gap-[33px] items-start relative shrink-0">
        <Frame13Helper />
        <Frame13Helper />
        <Frame13Helper />
      </div>
      <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[374px]">
        <Helper text="䷸" text1="#57" text2="conception" text3="011011" />
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363636] text-[22px] text-justify tracking-[0.66px] w-[374px]">
        <p className="leading-[1.5]">“Small success. It is beneficial to have somewhere to go. It is beneficial to see The Great One.”</p>
      </div>
      <div className="h-[22px] shrink-0 w-[256px]" />
      <div className="bg-[#389e96] h-[62px] relative rounded-[18px] shrink-0 w-[251px]" data-name="BTN">
        <div className="absolute flex flex-col font-['Press_Start_2P:Regular',sans-serif] justify-center leading-[0] left-[125px] not-italic text-[30px] text-center text-nowrap text-white top-[31px] tracking-[4.5px] translate-x-[-50%] translate-y-[-50%]">
          <p className="leading-[100px]">GUIDE</p>
        </div>
      </div>
      <div className="flex flex-col font-['Press_Start_2P:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-[rgba(54,54,54,0.63)] text-center text-nowrap tracking-[6.48px]">
        <p className="leading-[100px]">(Redo)</p>
      </div>
      <div className="absolute flex flex-col font-['Silkscreen:Regular',sans-serif] justify-end leading-[0] left-[calc(20%+132px)] not-italic text-[24px] text-[rgba(54,54,54,0.47)] text-center top-[80px] tracking-[1.44px] translate-x-[-50%] translate-y-[-100%] w-[256px]">
        <p className="leading-[1.25]">H1.1.4-H57</p>
      </div>
    </div>
  );
}