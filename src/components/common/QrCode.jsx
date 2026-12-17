export function QrCode({ label }) {
  return (
    <div
      className="flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-xl border border-[#18120F] bg-white p-1.5"
      aria-label={`QR code to download ${label}`}
      role="img"
    >
      <svg viewBox="0 0 29 29" className="h-full w-full text-[#18120F]" fill="currentColor">
        {/* Top-left finder */}
        <path d="M1 1h7v7H1V1zm1 1v5h5V2H2zm1 1h3v3H3V3z" />
        {/* Top-right finder */}
        <path d="M21 1h7v7h-7V1zm1 1v5h5V2h-5zm1 1h3v3h-3V3z" />
        {/* Bottom-left finder */}
        <path d="M1 21h7v7H1v-7zm1 1v5h5v-5H2zm1 1h3v3H3v-3z" />
        {/* Data matrix pattern */}
        <path d="M10 1h2v2h-2V1zm4 0h2v1h-2V1zm3 1h2v2h-2V2zm-7 2h1v2h-1V4zm3 0h3v1h-3V4zm4 1h2v2h-2V5zm-6 2h2v2h-2V7zm4 0h2v1h-2V7zm-12 3h2v2H3v-2zm4 0h2v1H7v-1zm3 0h3v2h-3v-2zm5 0h2v2h-2v-2zm4 0h2v1h-2v-1zm3 0h2v2h-2v-2zm-19 3h1v2H2v-2zm3 0h3v2H5v-2zm4 0h2v2H9v-2zm4 0h2v1h-2v-1zm3 0h2v3h-2v-3zm4 0h3v2h-3v-2zm-17 3h2v2H3v-2zm4 0h2v2H7v-2zm4 1h2v2h-2v-2zm4 0h1v2h-1v-2zm3 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-12 3h2v2h-2v-2zm4 0h3v1h-3v-1zm4 0h2v2h-2v-2zm4 0h2v1h-2v-1zm-11 3h2v2h-2v-2zm4 0h2v3h-2v-3zm3 0h3v2h-3v-2zm5 0h2v2h-2v-2zm-11 3h1v2h-1v-2zm5 0h2v2h-2v-2zm4 0h3v2h-3v-2z" />
      </svg>
    </div>
  );
}
