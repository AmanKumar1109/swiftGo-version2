export function BrandLogo({ size = 'md' }) {
  const boxSize = size === 'sm' ? 'h-6 w-6 rounded-md' : 'h-7 w-7 rounded-lg';
  const textSize = size === 'sm' ? 'text-sm' : 'text-[17px]';

  return (
    <a
      href="#"
      className="inline-flex items-center gap-2 focus:outline-none"
      aria-label="SwiftGo Home"
    >
      <span
        className={`inline-flex ${boxSize} items-center justify-center bg-[#DF2B2B] font-extrabold text-white shadow-xs`}
      >
        <svg
          viewBox="0 0 24 24"
          className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16.5 6.5C15 5.2 12.8 4.8 10.6 5.3C8.2 5.8 7 7.3 7.2 9.1C7.4 11 9.5 11.6 12.2 12.2C15 12.8 17 13.7 16.8 16C16.6 18.2 14.3 19.3 11.5 19.2C9.2 19.1 7.6 18.3 6.5 17" />
        </svg>
      </span>
      <span className={`${textSize} font-extrabold tracking-tight text-[#18120F]`}>
        SwiftGo
      </span>
    </a>
  );
}
