type Frame8TextProps = {
  text: string;
};

function Frame8Text({ text }: Frame8TextProps) {
  return (
    <div style={{ "--transform-inner-width": "20.5", "--transform-inner-height": "35.984375" } as React.CSSProperties} className="flex h-[32px] items-center justify-center relative shrink-0 w-[36px]">
      <div className="flex-none rotate-[90deg]">
        <div className="flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[0] not-italic relative text-[#378f88] text-[36px] text-center text-nowrap tracking-[6.48px]">
          <p className="leading-none">{text}</p>
        </div>
      </div>
    </div>
  );
}

function Helper() {
  return (
    <div style={{ "--transform-inner-width": "27.515625", "--transform-inner-height": "35.984375" } as React.CSSProperties} className="flex h-[27px] items-center justify-center relative shrink-0 w-[36px]">
      <div className="flex-none rotate-[90deg]">
        <div className="flex flex-col font-['Silkscreen:Bold',sans-serif] justify-center leading-[0] not-italic relative text-[#378f88] text-[36px] text-center text-nowrap tracking-[6.48px]">
          <p className="leading-none">{`>`}</p>
        </div>
      </div>
    </div>
  );
}

export default function Screen4Wire() {
  return (
    <div className="bg-[#f2f2f2] content-stretch flex flex-col gap-[44px] items-center pb-[57px] pt-[114px] px-[86px] relative size-full" data-name="Screen 4 wire">
      <div className="content-stretch flex flex-col items-center pb-[22px] pt-0 px-0 relative shrink-0">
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
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363636] text-[22px] text-justify tracking-[0.44px] w-[374px]">
        <p className="leading-[1.5]">“The movement of heaven is full of power. The Superior One make themselves strong and untiring.”</p>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#378f88] text-[22px] text-justify tracking-[0.88px] w-[374px]">
        <p className="leading-[1.5]">Placeholder paragraph text that gives detailed advices or suggestions.</p>
      </div>
      <div className="flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#378f88] text-[30px] tracking-[0.6px] w-[374px]">
        <p className="leading-[1.5]">Line 1————————</p>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363636] text-[22px] text-justify tracking-[0.88px] w-[374px]">
        <p className="leading-[1.5]">“The dragon lying hid in the deep. Not in the time for active doing.”</p>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#378f88] text-[22px] text-justify tracking-[0.88px] w-[374px]">
        <p className="leading-[1.5]">Placeholder paragraph text that gives detailed advices or suggestions.</p>
      </div>
      <div className="flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#378f88] text-[30px] tracking-[0.6px] w-[374px]">
        <p className="leading-[1.5]">Line 4————————</p>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363636] text-[22px] text-justify tracking-[0.88px] w-[374px]">
        <p className="leading-[1.5]">“The dragon leaps from the abyss. No blame.”</p>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#378f88] text-[22px] text-justify tracking-[0.88px] w-[374px]">
        <p className="leading-[1.5]">Placeholder paragraph text that gives detailed advices or suggestions.</p>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
        <div className="[grid-area:1_/_1] content-stretch flex gap-[33px] items-start ml-0 mt-0 relative">
          <Helper />
          <Helper />
          <Helper />
          <Helper />
          <Helper />
          <Helper />
        </div>
        <div className="[grid-area:1_/_1] content-stretch flex gap-[33px] items-start ml-[103.5px] mt-[66px] relative">
          <Helper />
          <Helper />
          <Helper />
        </div>
        <div className="[grid-area:1_/_1] content-stretch flex items-start ml-[172.5px] mt-[132px] relative">
          <Helper />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center pb-[22px] pt-0 px-0 relative shrink-0">
        <div className="content-stretch flex flex-col gap-[27px] items-center leading-[0] relative shrink-0 text-center w-[256px]">
          <div className="flex flex-col font-['Silkscreen:Regular',sans-serif] justify-center leading-[1.25] min-w-full not-italic relative shrink-0 text-[#363636] text-[30px] tracking-[1.8px] w-[min-content]">
            <p className="mb-0">#57</p>
            <p>conception</p>
          </div>
          <div className="flex flex-col font-['Silkscreen:Regular','Noto_Sans_Symbols2:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#378f88] text-[99px] text-nowrap tracking-[10.89px]">
            <p className="leading-[100px]">䷸</p>
          </div>
          <div className="flex flex-col font-['Pixelify_Sans:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#363636] text-[0px] text-nowrap tracking-[27px]">
            <p className="font-['Silkscreen:Regular',sans-serif] leading-none not-italic text-[30px]">
              <span className="text-[#363636]">0</span>11<span className="text-[#363636]">01</span>1
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363636] text-[22px] text-justify tracking-[0.88px] w-[374px]">
        <p className="leading-[1.5]">“Small success. It is beneficial to have somewhere to go. It is beneficial to see The Great One.”</p>
      </div>
      <div className="flex flex-col font-['Pixelify_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#378f88] text-[22px] text-justify tracking-[0.88px] w-[374px]">
        <p className="leading-[1.5]">Placeholder paragraph text that gives detailed advices or suggestions.</p>
      </div>
      <div className="content-stretch flex gap-[33px] items-start pb-[34px] pt-[40px] px-0 relative shrink-0">
        <Frame8Text text="*" />
        <Frame8Text text="*" />
        <Frame8Text text="*" />
      </div>
      <div className="absolute flex flex-col font-['Silkscreen:Regular',sans-serif] justify-end leading-[0] left-[calc(20%+132px)] not-italic text-[24px] text-[rgba(54,54,54,0.47)] text-center top-[80px] tracking-[1.44px] translate-x-[-50%] translate-y-[-100%] w-[256px]">
        <p className="leading-[1.25]">H1.1.4-H57</p>
      </div>
      <div className="bg-[#389e96] h-[62px] relative rounded-[18px] shrink-0 w-[251px]" data-name="BTN">
        <div className="absolute flex flex-col font-['Press_Start_2P:Regular',sans-serif] justify-center leading-[0] left-[125.5px] not-italic text-[30px] text-center text-white top-[31px] tracking-[8.1px] translate-x-[-50%] translate-y-[-50%] w-[251px]">
          <p className="leading-[100px]">REDO</p>
        </div>
      </div>
    </div>
  );
}