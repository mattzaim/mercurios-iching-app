import { useState, useEffect, useRef } from "react";

interface BinaryBackgroundProps {
  color: string;
}

export default function BinaryBackground({ color }: BinaryBackgroundProps) {
  const [binaryDigits, setBinaryDigits] = useState<string[]>([]);
  const digitsRef = useRef<string[]>([]);

  useEffect(() => {
    const generateBinaryDigits = () => {
      const fontSize = Math.min(window.innerWidth, window.innerHeight) * 0.09;
      const charWidth = fontSize * 0.6;
      const lineHeight = fontSize;
      const charsPerLine = Math.ceil((window.innerWidth + 80) / charWidth);
      const numLines = Math.ceil((window.innerHeight + 80) / lineHeight) + 3;
      const arr = Array.from({ length: charsPerLine * numLines }, () => Math.random() > 0.5 ? "1" : "0");
      digitsRef.current = arr;
      setBinaryDigits([...arr]);
    };
    generateBinaryDigits();
    const flipInterval = setInterval(() => {
      const arr = digitsRef.current;
      if (!arr.length) return;
      const count = Math.floor(arr.length * 0.09);
      for (let i = 0; i < count; i++) {
        const idx = Math.floor(Math.random() * arr.length);
        arr[idx] = arr[idx] === "1" ? "0" : "1";
      }
      setBinaryDigits([...arr]);
    }, 120);
    let timer: ReturnType<typeof setTimeout>;
    const handleResize = () => { clearTimeout(timer); timer = setTimeout(generateBinaryDigits, 150); };
    window.addEventListener("resize", handleResize);
    return () => { clearTimeout(timer); clearInterval(flipInterval); window.removeEventListener("resize", handleResize); };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ zIndex: 0, WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 100%)', maskImage: 'linear-gradient(to top, transparent 0%, black 100%)' }}>
      <div className="font-['AncientComputerCode','Pixelify_Sans',monospace] font-normal opacity-[0.3] text-[9vmin] text-left tracking-[0.09em] w-full h-full flex items-start justify-start" style={{ color }}>
        <p className="leading-none break-all whitespace-normal opacity-75">{binaryDigits.join("")}</p>
      </div>
    </div>
  );
}
