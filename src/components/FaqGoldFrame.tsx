export function FaqGoldFrame() {
  return (
    <div className="relative aspect-square w-full max-w-[290px] mx-auto overflow-hidden rounded-[22px] bg-[#E8E1D7] flex items-center justify-center p-6 md:p-8 shadow-sm">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,250,242,0.55) 0%, rgba(226,216,204,0.2) 55%, rgba(182,166,148,0.35) 100%)',
        }}
      />
      <div className="relative w-[76%] h-[88%] bg-[#191816] p-[7px] shadow-[0_14px_30px_rgba(25,22,18,0.22)]">
        <div className="w-full h-full bg-[#FBF7F1] p-4 flex items-center justify-center">
          <div className="w-full h-full bg-[#F4EFE6] flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 140 190" className="w-full h-full" aria-label="Illustration botanique dorée encadrée">
              <defs>
                <linearGradient id="goldLeafA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E1BC58" />
                  <stop offset="55%" stopColor="#C19129" />
                  <stop offset="100%" stopColor="#8B651A" />
                </linearGradient>
                <linearGradient id="darkLeafB" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#262420" />
                  <stop offset="100%" stopColor="#0E0D0B" />
                </linearGradient>
              </defs>
              <path
                d="M72 182 C70 145, 76 112, 86 76 C92 52, 88 28, 82 14"
                stroke="#3A3125"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M74 148 C50 142, 34 126, 26 105 C49 107, 65 122, 74 148Z"
                fill="url(#darkLeafB)"
              />
              <path
                d="M75 130 C98 122, 114 106, 121 82 C99 88, 82 106, 75 130Z"
                fill="url(#goldLeafA)"
              />
              <path
                d="M80 98 C55 92, 39 76, 33 52 C56 58, 72 74, 80 98Z"
                fill="url(#goldLeafA)"
                opacity="0.92"
              />
              <path
                d="M84 74 C103 66, 116 50, 120 30 C100 37, 88 53, 84 74Z"
                fill="url(#darkLeafB)"
              />
              <path
                d="M82 48 C65 40, 56 26, 56 12 C72 18, 80 32, 82 48Z"
                fill="url(#darkLeafB)"
              />
              <circle cx="52" cy="118" r="2.2" fill="#F4EFE6" opacity="0.22" />
              <path
                d="M74 148 C58 134, 44 120, 32 109"
                stroke="#D4A537"
                strokeWidth="0.9"
                opacity="0.55"
                fill="none"
              />
              <path
                d="M75 130 C92 115, 106 100, 115 88"
                stroke="#FBF7F1"
                strokeWidth="0.9"
                opacity="0.65"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
