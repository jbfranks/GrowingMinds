export function SproutMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="18" cy="18" r="16.5" fill="#E3EBDD" stroke="#B89B74" strokeWidth="1.2" />
      <path
        d="M18 28V16.5"
        stroke="#5A7056"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18 19.5C13.5 19.5 10.5 16.5 10.5 12C14.8 12 18 14.8 18 19.5Z"
        fill="#6F876B"
        stroke="#2B3D2C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.5C18 11.8 21.3 8.8 25.8 8.8C25.8 13.5 22.8 16.5 18 16.5Z"
        fill="#8CA387"
        stroke="#2B3D2C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 28H23.5"
        stroke="#8B6F4E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BotanicalDivider({
  label,
  as = "h2",
}: {
  label: string;
  as?: "h1" | "h2" | "h3";
}) {
  const Heading = as;
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5 my-2">
      <div className="hidden sm:flex items-center gap-2 flex-1 max-w-[140px]">
        <span className="h-[1.5px] flex-1 bg-tan-border/80 rounded-full" />
        <svg viewBox="0 0 32 16" fill="none" aria-hidden="true" className="w-7 h-3.5 text-sage">
          <path d="M2 8H29" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M12 8C12 4.5 15 2.5 18.5 2.5C18.5 6 15.5 8 12 8Z" fill="#6F876B" />
          <path d="M18 8C18 11.5 21 13.5 24.5 13.5C24.5 10 21.5 8 18 8Z" fill="#8CA387" />
        </svg>
      </div>
      <Heading className="text-2xl sm:text-3xl font-semibold text-forest text-center tracking-tight">
        {label}
      </Heading>
      <div className="hidden sm:flex items-center gap-2 flex-1 max-w-[140px]">
        <svg viewBox="0 0 32 16" fill="none" aria-hidden="true" className="w-7 h-3.5 text-sage scale-x-[-1]">
          <path d="M2 8H29" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M12 8C12 4.5 15 2.5 18.5 2.5C18.5 6 15.5 8 12 8Z" fill="#6F876B" />
          <path d="M18 8C18 11.5 21 13.5 24.5 13.5C24.5 10 21.5 8 18 8Z" fill="#8CA387" />
        </svg>
        <span className="h-[1.5px] flex-1 bg-tan-border/80 rounded-full" />
      </div>
    </div>
  );
}
