import React, { useState } from "react";
import { MoveHorizontal } from "lucide-react";

/**
 * Cute purple mascot icon wearing a beret for Navbar & Footer branding
 */
export function DoodleMascotLogo({ className = "w-11 h-11" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft cream badge */}
      <circle cx="32" cy="34" r="26" fill="#F6F1FA" stroke="#43245D" strokeWidth="2.5" />
      {/* Doodle's rounded purple head/body */}
      <path
        d="M17 44C17 31 23 23 32 23C41 23 47 31 47 44C47 50 41.5 55 32 55C22.5 55 17 50 17 44Z"
        fill="#7C46A8"
        stroke="#43245D"
        strokeWidth="2.5"
      />
      {/* Jaunty Artist Beret */}
      <path
        d="M14 25C13 17.5 22 13 33 13.5C43 14 50 19.5 48 25.5C46.5 29.5 20 29 14 25Z"
        fill="#FF6B6B"
        stroke="#43245D"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M31 13C31.5 10 34 8.5 36.5 9"
        stroke="#43245D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Eyes */}
      <circle cx="26.5" cy="36" r="2.6" fill="#43245D" />
      <circle cx="37.5" cy="36" r="2.6" fill="#43245D" />
      <circle cx="27.4" cy="35.1" r="0.9" fill="#FFFFFF" />
      <circle cx="38.4" cy="35.1" r="0.9" fill="#FFFFFF" />
      {/* Rosy cheeks */}
      <ellipse cx="22.5" cy="40" rx="2.6" ry="1.5" fill="#FF9EB5" opacity="0.85" />
      <ellipse cx="41.5" cy="40" rx="2.6" ry="1.5" fill="#FF9EB5" opacity="0.85" />
      {/* Happy smile */}
      <path
        d="M27.5 41.5C29 44.2 35 44.2 36.5 41.5"
        stroke="#43245D"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Tiny golden paintbrush */}
      <path
        d="M46 47L55 34"
        stroke="#FFB800"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M55 34C57 31 58.5 31.5 57.5 34.5C56.8 36.5 54.8 36 55 34Z"
        fill="#2EC4B6"
        stroke="#43245D"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/**
 * Full Hero illustration of Doodle: purple art buddy with beret, paintbrush & palette
 */
export function DoodleHeroMascot({ className = "w-full max-w-[330px]" }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Doodle, the purple art buddy mascot wearing a beret and holding a paintbrush and palette"
    >
      {/* Background paint splashes */}
      <circle cx="182" cy="184" r="134" fill="#F6F1FA" />
      <path
        d="M66 130C52 112 68 85 92 92C108 97 104 126 88 134C78 139 71 137 66 130Z"
        fill="#FFB800"
        opacity="0.28"
      />
      <path
        d="M286 112C302 96 326 112 316 134C309 149 282 142 278 128C276 121 280 117 286 112Z"
        fill="#2EC4B6"
        opacity="0.25"
      />
      <path
        d="M288 262C306 254 322 274 308 292C298 304 276 292 278 276C279 269 282 265 288 262Z"
        fill="#FF6B6B"
        opacity="0.22"
      />

      {/* Ground shadow */}
      <ellipse cx="180" cy="316" rx="92" ry="14" fill="#43245D" opacity="0.12" />

      {/* Left arm holding palette */}
      <path
        d="M114 218C90 222 76 238 82 252C88 265 110 258 124 244"
        fill="#8E54BE"
        stroke="#43245D"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right arm raised with paintbrush */}
      <path
        d="M244 212C268 198 282 178 274 162C266 148 248 162 238 182"
        fill="#8E54BE"
        stroke="#43245D"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Doodle's plump friendly purple body */}
      <path
        d="M106 238C106 164 134 114 182 114C230 114 258 164 258 238C258 284 226 306 182 306C138 306 106 284 106 238Z"
        fill="#8E54BE"
        stroke="#43245D"
        strokeWidth="5"
      />

      {/* Soft belly highlight */}
      <ellipse cx="182" cy="242" rx="46" ry="40" fill="#A974D6" opacity="0.55" />

      {/* Cute little feet */}
      <ellipse cx="146" cy="304" rx="22" ry="11" fill="#6B3796" stroke="#43245D" strokeWidth="4.5" />
      <ellipse cx="218" cy="304" rx="22" ry="11" fill="#6B3796" stroke="#43245D" strokeWidth="4.5" />

      {/* Doodle's Artist Apron Pocket */}
      <path
        d="M150 238H214V268C214 278 202 284 182 284C162 284 150 278 150 268V238Z"
        fill="#FFFBF5"
        stroke="#43245D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M164 256H200" stroke="#FFB800" strokeWidth="4" strokeLinecap="round" />

      {/* Expressive Face */}
      <circle cx="156" cy="176" r="10.5" fill="#43245D" />
      <circle cx="208" cy="176" r="10.5" fill="#43245D" />
      <circle cx="159.5" cy="172" r="3.6" fill="#FFFFFF" />
      <circle cx="211.5" cy="172" r="3.6" fill="#FFFFFF" />

      {/* Eyebrows */}
      <path d="M144 157C150 152 161 152 166 156" stroke="#43245D" strokeWidth="4" strokeLinecap="round" />
      <path d="M198 156C203 152 214 152 220 157" stroke="#43245D" strokeWidth="4" strokeLinecap="round" />

      {/* Rosy cheeks */}
      <ellipse cx="136" cy="192" rx="10" ry="6" fill="#FF6B6B" opacity="0.45" />
      <ellipse cx="228" cy="192" rx="10" ry="6" fill="#FF6B6B" opacity="0.45" />

      {/* Big joyful smile */}
      <path
        d="M162 195C170 212 194 212 202 195Z"
        fill="#43245D"
        stroke="#43245D"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M171 205C177 202 187 202 193 205" stroke="#FF6B6B" strokeWidth="4" strokeLinecap="round" />

      {/* Jaunty Artist Beret */}
      <path
        d="M104 126C96 92 142 66 190 68C236 70 268 96 254 124C244 142 122 142 104 126Z"
        fill="#FF6B6B"
        stroke="#43245D"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M118 127C148 136 218 136 244 126"
        stroke="#43245D"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M182 68C184 54 195 46 206 49"
        stroke="#43245D"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Beret highlight */}
      <path
        d="M132 96C148 84 176 80 202 83"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Wooden Paint Palette */}
      <g transform="translate(36 212) rotate(-14)">
        <path
          d="M14 48C4 30 16 8 42 6C68 4 86 20 82 40C79 54 62 56 54 66C46 76 22 66 14 48Z"
          fill="#FFE4B5"
          stroke="#43245D"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Thumb hole */}
        <circle cx="56" cy="46" r="6.5" fill="#F6F1FA" stroke="#43245D" strokeWidth="3.5" />
        {/* Paint blobs */}
        <circle cx="28" cy="24" r="7.5" fill="#FF6B6B" />
        <circle cx="48" cy="18" r="7" fill="#FFB800" />
        <circle cx="66" cy="27" r="6.5" fill="#2EC4B6" />
        <circle cx="30" cy="43" r="6.5" fill="#9B5DE5" />
      </g>

      {/* Hero Paintbrush in right hand */}
      <g transform="translate(262 114) rotate(22)">
        {/* Handle */}
        <rect
          x="10"
          y="36"
          width="11"
          height="66"
          rx="5.5"
          fill="#FFB800"
          stroke="#43245D"
          strokeWidth="4"
        />
        {/* Ferrule */}
        <rect
          x="9.5"
          y="24"
          width="12"
          height="14"
          rx="2.5"
          fill="#E5E7EB"
          stroke="#43245D"
          strokeWidth="3.5"
        />
        {/* Bristles dipped in teal paint */}
        <path
          d="M15.5 2C24 10 25 22 21 25H10C6 22 7 10 15.5 2Z"
          fill="#2EC4B6"
          stroke="#43245D"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Paint droplet */}
        <circle cx="22" cy="8" r="3.5" fill="#FFB800" />
      </g>

      {/* Playful sparkles */}
      <path d="M58 174L63 162L68 174L80 179L68 184L63 196L58 184L46 179L58 174Z" fill="#FFB800" />
      <path d="M306 196L309 188L312 196L320 199L312 202L309 210L306 202L298 199L306 196Z" fill="#9B5DE5" />
    </svg>
  );
}

/**
 * Interactive Day 1 vs Day 100 Comparison Card
 */
export function Day1Vs100Card() {
  const [splitPercent, setSplitPercent] = useState(52);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-[0_18px_45px_rgba(67,36,93,0.12)] border-2 border-[#EDE5F3]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9B5DE5] bg-[#F6F1FA] px-2.5 py-1 rounded-full">
            Interactive Progress Preview
          </span>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#43245D] mt-1">
            Day 1 vs. Day 100 Redraw
          </h3>
        </div>

        {/* Quick toggle pills */}
        <div className="flex items-center bg-[#F6F1FA] p-1 rounded-full border border-[#E7DAF2]">
          <button
            type="button"
            onClick={() => setSplitPercent(88)}
            className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
              splitPercent > 70
                ? "bg-[#43245D] text-white"
                : "text-[#43245D] hover:bg-white/70"
            }`}
          >
            Day 1
          </button>
          <button
            type="button"
            onClick={() => setSplitPercent(50)}
            className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
              splitPercent >= 30 && splitPercent <= 70
                ? "bg-[#FFB800] text-[#43245D]"
                : "text-[#43245D] hover:bg-white/70"
            }`}
          >
            Split
          </button>
          <button
            type="button"
            onClick={() => setSplitPercent(12)}
            className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
              splitPercent < 30
                ? "bg-[#2EC4B6] text-white"
                : "text-[#43245D] hover:bg-white/70"
            }`}
          >
            Day 100
          </button>
        </div>
      </div>

      {/* Comparison Canvas */}
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-[#E9DDF5] select-none bg-[#FFFDF9]">
        {/* RIGHT / UNDERLAY: DAY 100 MASTERPIECE */}
        <div className="absolute inset-0">
          <svg
            viewBox="0 0 480 300"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-label="Day 100 finished colourful cottage illustration"
          >
            <defs>
              <linearGradient id="sky100" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#BDE9FF" />
                <stop offset="65%" stopColor="#FFF2D6" />
                <stop offset="100%" stopColor="#FFE1B5" />
              </linearGradient>
              <linearGradient id="hill100" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7ED957" />
                <stop offset="100%" stopColor="#2EC4B6" />
              </linearGradient>
            </defs>
            {/* Sky & sun */}
            <rect width="480" height="300" fill="url(#sky100)" />
            <circle cx="390" cy="64" r="34" fill="#FFB800" />
            <circle cx="390" cy="64" r="46" fill="#FFB800" opacity="0.22" />
            {/* Soft painted clouds */}
            <path d="M58 68C58 56 72 48 84 54C92 42 114 44 120 58C134 58 142 74 130 82H66C58 82 58 74 58 68Z" fill="#FFFFFF" opacity="0.9" />
            <path d="M250 48C250 40 260 35 269 39C275 30 291 31 296 42C306 42 312 53 303 60H256C250 60 250 53 250 48Z" fill="#FFFFFF" opacity="0.85" />
            {/* Distant hills */}
            <path d="M0 218Q120 165 250 205T480 186V300H0Z" fill="#8CD790" />
            <path d="M0 232Q160 198 310 228T480 212V300H0Z" fill="url(#hill100)" />
            {/* Winding path */}
            <path d="M225 232C210 255 255 272 222 300H268C294 270 252 252 250 232Z" fill="#F4D39C" />
            {/* Cozy shaded cottage */}
            <rect x="174" y="150" width="122" height="84" rx="4" fill="#FFF7EB" stroke="#43245D" strokeWidth="3.5" />
            {/* Side shading */}
            <rect x="256" y="150" width="40" height="84" fill="#EBDDF4" opacity="0.7" />
            {/* Chimney + curl smoke */}
            <rect x="258" y="96" width="18" height="36" rx="2" fill="#9B5DE5" stroke="#43245D" strokeWidth="3" />
            <path d="M267 90C262 80 274 74 268 62" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
            {/* Detailed tiled roof */}
            <path d="M158 156L235 94L312 156Z" fill="#FF6B6B" stroke="#43245D" strokeWidth="4" strokeLinejoin="round" />
            <path d="M196 125L235 94L274 125" stroke="#FFFBF5" strokeWidth="2.5" opacity="0.55" />
            {/* Arched door & warm lit window */}
            <path d="M220 234V194C220 184 248 184 248 194V234Z" fill="#43245D" />
            <circle cx="241" cy="212" r="2.5" fill="#FFB800" />
            <rect x="188" y="172" width="24" height="24" rx="4" fill="#FFB800" stroke="#43245D" strokeWidth="3" />
            <path d="M200 172V196M188 184H212" stroke="#43245D" strokeWidth="2.5" />
            {/* Lush layered tree */}
            <path d="M110 238V170" stroke="#6F4E37" strokeWidth="10" strokeLinecap="round" />
            <circle cx="110" cy="144" r="38" fill="#2EC4B6" stroke="#43245D" strokeWidth="3.5" />
            <circle cx="88" cy="158" r="24" fill="#4FD1C5" />
            <circle cx="132" cy="158" r="24" fill="#20A396" />
            <circle cx="112" cy="126" r="20" fill="#7BE3D8" opacity="0.7" />
            {/* Flowers */}
            <circle cx="72" cy="256" r="5" fill="#FF6B6B" />
            <circle cx="145" cy="264" r="5" fill="#FFB800" />
            <circle cx="348" cy="252" r="6" fill="#9B5DE5" />
            <circle cx="378" cy="266" r="5" fill="#FF6B6B" />
          </svg>
          <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#2EC4B6] text-white text-xs font-extrabold shadow">
            Day 100 ✨
          </span>
        </div>

        {/* LEFT / OVERLAY: DAY 1 SKETCH */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          <svg
            viewBox="0 0 480 300"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-label="Day 1 simple pencil sketch of the same cottage"
          >
            {/* Sketchbook paper background */}
            <rect width="480" height="300" fill="#FFFDF8" />
            {/* Faint notebook lines */}
            <g stroke="#E6DFF0" strokeWidth="1.2">
              <line x1="0" y1="60" x2="480" y2="60" />
              <line x1="0" y1="110" x2="480" y2="110" />
              <line x1="0" y1="160" x2="480" y2="160" />
              <line x1="0" y1="210" x2="480" y2="210" />
              <line x1="0" y1="260" x2="480" y2="260" />
            </g>
            {/* Simple wobbly ground line */}
            <path d="M24 238Q180 232 456 240" stroke="#7A6A8A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Simple stick sun */}
            <circle cx="388" cy="66" r="22" stroke="#D49B27" strokeWidth="2.5" fill="none" />
            <g stroke="#D49B27" strokeWidth="2.2" strokeLinecap="round">
              <line x1="388" y1="30" x2="388" y2="38" />
              <line x1="388" y1="94" x2="388" y2="102" />
              <line x1="352" y1="66" x2="360" y2="66" />
              <line x1="416" y1="66" x2="424" y2="66" />
              <line x1="364" y1="42" x2="370" y2="48" />
              <line x1="406" y1="84" x2="412" y2="90" />
            </g>
            {/* Wobbly beginner box house */}
            <path
              d="M180 158L288 160L285 236L182 235Z"
              stroke="#6C5A7D"
              strokeWidth="2.6"
              fill="none"
              strokeLinejoin="round"
            />
            <path
              d="M172 158L233 108L296 160"
              stroke="#6C5A7D"
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Simple rectangle door & window */}
            <rect x="220" y="196" width="24" height="39" stroke="#6C5A7D" strokeWidth="2.3" fill="none" />
            <rect x="192" y="176" width="18" height="18" stroke="#6C5A7D" strokeWidth="2.2" fill="none" />
            {/* Lollipop stick tree */}
            <line x1="112" y1="236" x2="114" y2="178" stroke="#6C5A7D" strokeWidth="3" strokeLinecap="round" />
            <circle cx="114" cy="154" r="26" stroke="#6C5A7D" strokeWidth="2.5" fill="none" />
          </svg>
          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#43245D] text-white text-xs font-extrabold shadow">
            Day 1 ✏️
          </span>
        </div>

        {/* Vertical Divider & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(67,36,93,0.45)] pointer-events-none"
          style={{ left: `${splitPercent}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FFB800] border-2 border-[#43245D] shadow-lg flex items-center justify-center text-[#43245D]">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Interactive Range Input Overlay */}
        <input
          type="range"
          min="5"
          max="95"
          value={splitPercent}
          onChange={(e) => setSplitPercent(Number(e.target.value))}
          aria-label="Drag to compare Day 1 and Day 100 artwork"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>

      <p className="text-xs text-[#6B567D] font-medium mt-2.5 flex items-center justify-between">
        <span>Drag slider to see 100 days of daily practice</span>
        <span className="font-bold text-[#43245D]">Same child. Same scene.</span>
      </p>
    </div>
  );
}

/**
 * Brush-stroke SVG divider transitioning into #43245D
 */
export function BrushDividerTop({ fill = "#43245D" }) {
  return (
    <div className="w-full overflow-hidden leading-none -mb-px" aria-hidden="true">
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-12 sm:h-16 md:h-20"
        preserveAspectRatio="none"
      >
        <path
          d="M0 52C180 18 340 82 540 50C740 18 910 78 1120 42C1270 16 1370 36 1440 52V90H0V52Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Brush-stroke SVG divider transitioning out of #43245D
 */
export function BrushDividerBottom({ fill = "#43245D" }) {
  return (
    <div className="w-full overflow-hidden leading-none -mt-px" aria-hidden="true">
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-12 sm:h-16 md:h-20"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H1440V38C1290 72 1140 12 940 44C740 76 560 16 350 50C190 76 80 54 0 34V0Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Organic hand-drawn squiggle underline
 */
export function SquiggleUnderline({ color = "#FFB800", className = "w-44 h-4" }) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 12C34 4 62 15 92 8C122 1 152 14 182 7C198 3 210 7 216 10"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
