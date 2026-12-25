import React, { useState } from "react";
import { type ThemeColors } from "../theme-config";
import ReadingLayout from "./ReadingLayout";
import { PrimaryButton } from "./Buttons";
import { HEXAGRAM_DATA } from "../hexagram-data";

const HEXAGRAM_LIST = Object.values(HEXAGRAM_DATA).sort(
  (a, b) => a.number - b.number,
);

function HexGlyph({ bits, color }: { bits: string; color: string }) {
  // bits[0] is the bottom line
  return (
    <svg aria-hidden="true" width="32" height="34" viewBox="0 0 24 26" className="shrink-0">
      {bits.split("").map((b, i) => {
        const y = (5 - i) * 4.4 + 1;
        return b === "1" ? (
          <rect key={i} x="0" y={y} width="24" height="2.6" fill={color} />
        ) : (
          <g key={i} fill={color}>
            <rect x="0" y={y} width="10" height="2.6" />
            <rect x="14" y={y} width="10" height="2.6" />
          </g>
        );
      })}
    </svg>
  );
}

interface UserGuideScreenProps {
  onClose: () => void;
  onSelectHexagram: (number: number) => void;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  themeColors: ThemeColors;
  scale?: number;
}

function Asterisk({ themeColors }: { themeColors: any }) {
  return (
    <div
      style={
        {
          "--transform-inner-width": "20.5",
          "--transform-inner-height": "35.984375",
        } as React.CSSProperties
      }
      aria-hidden="true"
      className="flex h-[32px] items-center justify-center relative shrink-0 [22px]"
    >
      <div className="flex-none rotate-[90deg]">
        <div
          className="flex flex-col font-['Silkscreen',monospace] justify-center leading-[0] not-italic relative text-[28px] text-center text-nowrap tracking-[6.48px]"
          style={{ color: themeColors.highlight, opacity: 0.7 }}
        >
          <p className="leading-none">*</p>
        </div>
      </div>
    </div>
  );
}

function ToggleHeader({
  label,
  open,
  onToggle,
  preview,
  themeColors,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  preview?: string;
  themeColors: any;
}) {
  const isDouble = label.startsWith(">>");
  const indicator = open
    ? isDouble
      ? "vv"
      : "v"
    : isDouble
      ? ">>"
      : ">";
  const rest = label.replace(/^>>?\s*/, "");
  const previewText =
    !open && preview
      ? preview.length > 80
        ? preview.slice(0, 80) + "..."
        : preview
      : null;
  return (
    <button
      onClick={onToggle}
      className="font-['Silkscreen',monospace] not-italic tracking-[0.6px] w-full text-left cursor-pointer focus:outline-none"
      style={{ color: themeColors.highlight, fontSize: "23px" }}
    >
      <div className="leading-[1.5]">
        <span>
          {indicator} {rest}
        </span>
      </div>
      {previewText && (
        <div
          className="font-['AncientComputerCode','Pixelify_Sans',monospace] leading-[1.5] tracking-[0.88px] mt-[10px]"
          style={{ fontSize: "18px", opacity: 0.7 }}
        >
          {previewText}
        </div>
      )}
    </button>
  );
}

function SectionHeader({
  label,
  themeColors,
}: {
  label: string;
  themeColors: any;
}) {
  return (
    <div
      className="flex flex-col font-['Silkscreen',monospace] justify-center leading-[0] not-italic shrink-0 tracking-[0.6px] w-full"
      style={{ color: themeColors.highlight, fontSize: "25px" }}
    >
      <div className="leading-[1.5]">
        <span>{label}</span>
      </div>
    </div>
  );
}

function BodyText({
  children,
  themeColors,
  highlight = false,
}: {
  children: React.ReactNode;
  themeColors: any;
  highlight?: boolean;
}) {
  return (
    <div
      className="flex flex-col font-['AncientComputerCode','Pixelify_Sans',monospace] font-medium justify-center leading-[0] shrink-0 text-justify tracking-[0.88px] w-full"
      style={{
        color: highlight
          ? themeColors.highlight
          : themeColors.text,
        fontSize: "20px",
      }}
    >
      <div className="leading-[1.5] flex flex-col gap-[1em]">
        {children}
      </div>
    </div>
  );
}

export default function UserGuideScreen({
  onClose,
  onSelectHexagram,
  theme,
  setTheme,
  themeColors,
  scale = 1,
}: UserGuideScreenProps) {
  const [openWhat, setOpenWhat] = useState(false);
  const [openHow, setOpenHow] = useState(false);
  const [openCast, setOpenCast] = useState(false);
  const [openRead, setOpenRead] = useState(false);
  const [openGuide, setOpenGuide] = useState(false);
  const [openDirectory, setOpenDirectory] = useState(false);

  return (
    <ReadingLayout
      theme={theme}
      setTheme={setTheme}
      themeColors={themeColors}
      referenceCode="USER GUIDE"
      gap="gap-[44px]"
    >
      {/* HEXAGRAM DIRECTORY */}
      <ToggleHeader
        label=">> 64 HEXAGRAMS LIST"
        open={openDirectory}
        onToggle={() => setOpenDirectory((v) => !v)}
        preview="A complete list of all 64 hexagrams with their names, numbers and texts."
        themeColors={themeColors}
      />
      {openDirectory && (
        <div
          className="grid grid-flow-col grid-rows-[repeat(32,auto)] grid-cols-2 gap-x-[16px] gap-y-[14px] w-full"
          role="list"
        >
          {HEXAGRAM_LIST.map((h) => (
            <div key={h.number} role="listitem">
              <button
                type="button"
                onClick={() => onSelectHexagram(h.number)}
                aria-label={`Read hexagram ${h.number}: ${h.name}`}
                className="flex w-full items-center gap-[10px] text-left cursor-pointer focus:outline-2 focus:outline-offset-2"
              >
                <HexGlyph bits={h.binary} color={themeColors.lineNormal} />
                <span className="flex flex-col leading-[1.2] min-w-0">
                  <span
                    className="font-['Silkscreen',monospace]"
                    style={{ color: themeColors.highlight, fontSize: "20px" }}
                  >
                    {String(h.number).padStart(2, "0")}
                  </span>
                  <span
                    className="font-['AncientComputerCode','Pixelify_Sans',monospace] tracking-[0.5px]"
                    style={{ color: themeColors.text, fontSize: "20px" }}
                  >
                    {h.name}
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Asterisks */}
      <div className="flex gap-[15px] items-start shrink-0 px-[0px] pt-[20px] pb-[15px]">
        <Asterisk themeColors={themeColors} />
        <Asterisk themeColors={themeColors} />
        <Asterisk themeColors={themeColors} />
      </div>

      {/* WHAT */}
      <ToggleHeader
        label=">> WHAT IS I CHING?"
        open={openWhat}
        onToggle={() => setOpenWhat((v) => !v)}
        preview="The original I Ching (or, the Book of Changes) is a three-thousand-year-old Taoistic method of reading life's changes."
        themeColors={themeColors}
      />
      {openWhat && (
        <BodyText themeColors={themeColors}>
          <p>
            The original I Ching (or, the Book of Changes) is a
            three-thousand-year-old Taoistic method of reading
            life's changes. It's an ancient system built on 64
            hexagrams —symbols made of 6 stacked lines.
          </p>
          <p>
            The system maps human experience across 64 patterns,
            each representing a unique state of change. Each
            hexagram carries a name, a judgment message, and 6
            line-specific meanings.
          </p>
          <p>
            Carl Jung saw I Ching as a window into the
            unconscious. Terence McKenna called it the oldest
            science of time —a code of the universe, written not
            in numbers but in the language of transformation.
          </p>
          <p>
            Mercurio's I Ching is a unique take to this ancient
            system, reinterpreted in a modern perspective, while
            preserving its essence in respect to its core
            philosophy. It is architected in a way to aid you
            see beyond the binaries.
          </p>
        </BodyText>
      )}

      {/* HOW */}
      <ToggleHeader
        label=">> HOW DOES IT WORK?"
        open={openHow}
        onToggle={() => setOpenHow((v) => !v)}
        preview="You ask your question related to any event, situation or condition; then cast your hexagrams."
        themeColors={themeColors}
      />
      {openHow && (
        <>
          <BodyText themeColors={themeColors}>
            <p>
              You ask your question related to any event,
              situation or condition; then cast your hexagrams.
              The result is not simply a prediction, but rather
              a mirror. A way of seeing where you stand.
            </p>
            <p>Follow these steps:</p>
          </BodyText>

          <ToggleHeader
            label="> CAST"
            open={openCast}
            onToggle={() => setOpenCast((v) => !v)}
            preview="You tap the button 6 times to cast hexagram lines digitally. Each tap produces a line — solid or broken."
            themeColors={themeColors}
          />
          {openCast && (
            <BodyText themeColors={themeColors}>
              <p>
                You tap the button 6 times to cast hexagram
                lines digitally. Each tap produces a line —
                solid or broken, and sometimes "changing." Six
                casts build your hexagram from the bottom up.
              </p>
              <p>
                A changing line is the moving parameter of your
                inquiry. This transforms your first hexagram
                into a second one. The changing lines are the
                heart of the reading: they show what is in
                motion in your situation.
              </p>
            </BodyText>
          )}

          <ToggleHeader
            label="> READ"
            open={openRead}
            onToggle={() => setOpenRead((v) => !v)}
            preview="Shows your hexagram(s) and the corresponding quotes from the Mercurio's Book of Changes."
            themeColors={themeColors}
          />
          {openRead && (
            <BodyText themeColors={themeColors}>
              <p>
                Shows your hexagram(s) and the corresponding
                quotes from the Mercurio's Book of Changes.
              </p>
              <p>
                ––The Main text: The main message of the
                hexagram, known as Judgment.
              </p>
              <p>
                –-The Changing Line texts: Specific guidance for
                lines in flux.
              </p>
            </BodyText>
          )}

          <ToggleHeader
            label="> GUIDE"
            open={openGuide}
            onToggle={() => setOpenGuide((v) => !v)}
            preview="Shows a deeper view of the same reading in detail. The phase readers are most engaged with."
            themeColors={themeColors}
          />
          {openGuide && (
            <BodyText themeColors={themeColors}>
              <p>
                Shows a deeper view of the same reading in
                detail.
              </p>
              <p>
                This is the phase readers are the most engaged
                with; it talks to your question regarding your
                inquiry, providing further insights.
              </p>
              <p>
                –-The Reference Code: A short code at the top
                (e.g. H1.3.6-H23) encodes your exact reading so
                you can look it up, save it, or share it. Tap to
                copy.
              </p>
            </BodyText>
          )}
        </>
      )}

      <div className="flex-1" />
      <div style={{ width: `${256 * scale}px` }}>
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            width: "256px",
          }}
        >
          <PrimaryButton
            onClick={onClose}
            label="CLOSE"
            themeColors={themeColors}
          />
        </div>
      </div>
    </ReadingLayout>
  );
}