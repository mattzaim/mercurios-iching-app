import { THEME_COLORS } from "../theme-config";
import { PrimaryButton, GhostButton } from "./Buttons";
import ScaledScreenLayout from "./ScaledScreenLayout";

interface TipScreenProps {
  scale: number;
  onTip: () => void;
  onLater: () => void;
}

export default function TipScreen({
  scale,
  onTip,
  onLater,
}: TipScreenProps) {
  const tipTheme = "dark";

  return (
    <ScaledScreenLayout
      scale={scale}
      backgroundColor={THEME_COLORS[tipTheme].bg}
      showBinaryBackground
      binaryColor={THEME_COLORS[tipTheme].text}
      showOverlay
      overlayColor={THEME_COLORS[tipTheme].bg}
      gap={20}
    >
      <div
        className="flex flex-col items-center w-[340px]"
        style={{ height: "890px", gap: "20px" }}
      >
        {/* === SEC1: top text === */}
        <div
          className="flex-1 flex items-center justify-center text-center font-['AncientComputerCode','Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.4] w-[340px]"
          style={{
            fontSize: "25px",
            color: THEME_COLORS[tipTheme].text,
          }}
        >
          <span>
            If this reading
            <br />
            served you...
          </span>
        </div>

        {/* === SEC2: divider + cup + text + divider === */}
        <div
          className="shrink-0 flex flex-col items-center justify-center w-[340px]"
          style={{ gap: "20px" }}
        >
          <div
            className="text-center font-['Silkscreen',monospace] tracking-[8px] leading-none"
            style={{
              fontSize: "20px",
              color: THEME_COLORS[tipTheme].textSecondary,
            }}
          >
            {/* * * * */}
          </div>

          <svg
            role="img"
            aria-label="hot beverage"
            width="80"
            height="80"
            viewBox="0 0 11 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              color: THEME_COLORS[tipTheme].text,
              marginLeft: "16px",
            }}
          >
            {/* steam dots */}
            <rect
              x="2"
              y="0"
              width="1"
              height="1"
              fill="currentColor"
            />
            <rect
              x="4"
              y="0"
              width="1"
              height="1"
              fill="currentColor"
            />
            <rect
              x="3"
              y="1"
              width="1"
              height="1"
              fill="currentColor"
            />
            <rect
              x="5"
              y="1"
              width="1"
              height="1"
              fill="currentColor"
            />
            {/* cup body */}
            <rect
              x="1"
              y="3"
              width="7"
              height="1"
              fill="currentColor"
            />
            <rect
              x="0"
              y="4"
              width="1"
              height="3"
              fill="currentColor"
            />
            <rect
              x="8"
              y="4"
              width="1"
              height="3"
              fill="currentColor"
            />
            {/* handle */}
            <rect
              x="9"
              y="4"
              width="1"
              height="1"
              fill="currentColor"
            />
            <rect
              x="10"
              y="5"
              width="1"
              height="1"
              fill="currentColor"
            />
            <rect
              x="9"
              y="6"
              width="1"
              height="1"
              fill="currentColor"
            />
            {/* bottom */}
            <rect
              x="1"
              y="7"
              width="7"
              height="1"
              fill="currentColor"
            />
            {/* saucer */}
            <rect
              x="0"
              y="9"
              width="9"
              height="1"
              fill="currentColor"
            />
          </svg>

          <div
            className="text-center font-['Silkscreen',monospace] tracking-[1.8px] leading-[1.25] w-full pl-[1.8px]"
            style={{
              fontSize: "25px",
              color: THEME_COLORS[tipTheme].text,
            }}
          >
            Support
            <br />
            the
            <br />
            oracle!
          </div>

          <div
            className="text-center font-['Silkscreen',monospace] tracking-[8px] leading-none"
            style={{
              fontSize: "20px",
              color: THEME_COLORS[tipTheme].textSecondary,
            }}
          >
            {/* * * * */}
          </div>

          <div
            className="text-center font-['AncientComputerCode','Pixelify_Sans',monospace] tracking-[1.8px] leading-[1.25]"
            style={{
              fontSize: "22px",
              color: THEME_COLORS[tipTheme].textSecondary,
              paddingTop: "16px",
            }}
          >
             
            <br />
             
          </div>
        </div>

        {/* === SEC3: TIP + Later === */}
        <div
          className="flex-1 flex flex-col items-center justify-center"
          style={{ width: "256px", gap: "16px" }}
        >
          <div className="flex items-center w-full">
            <PrimaryButton
              onClick={onTip}
              label="TIP"
              themeColors={THEME_COLORS[tipTheme]}
            />
          </div>
          <div style={{ position: "relative", top: "15px" }}>
            <GhostButton
              onClick={onLater}
              label="(Later)"
              themeColors={THEME_COLORS[tipTheme]}
            />
          </div>
        </div>
      </div>
    </ScaledScreenLayout>
  );
}