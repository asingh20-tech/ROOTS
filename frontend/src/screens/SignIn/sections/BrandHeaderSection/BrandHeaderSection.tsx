export const BrandHeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full flex-col items-center gap-2 border-b-2 border-solid border-[#c8bfa8] bg-[#ede8dc] px-5 py-4 sm:px-6 max-lg:[@media(min-height:720px)]:gap-4 max-lg:[@media(min-height:720px)]:py-8 lg:h-[220px] lg:flex-row lg:gap-0 lg:py-0 lg:pl-0 lg:pr-12">
      <img
        className="h-14 w-28 object-cover object-[center_35%] lg:h-[220px] lg:w-[258px] lg:object-center"
        alt="Roots tree emblem"
        src="/img/roots-tree-emblem-1.png"
      />
      <div className="flex min-w-0 flex-col items-center gap-1.5 text-center lg:flex-1">
        <h1 className="mt-[-1px] [font-family:'Lora',Helvetica] font-normal text-[#2e3b2c] text-4xl tracking-[0.15em] leading-none lg:text-[64px] lg:tracking-[8px] lg:leading-[normal]">
          ROOTS
        </h1>
        <p className="[font-family:'Inter',Helvetica] font-normal text-[#7a6e5c] text-[11px] tracking-[2px] leading-[normal] lg:text-[13px] lg:tracking-[3px]">
          YOUR FAMILY STORY BEGINS HERE
        </p>
      </div>
      <a
        className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-md border border-solid border-[#b0a48e] bg-[#faf8f4] px-[18px] lg:h-12"
        href="/"
        aria-label="Back to home"
      >
        <span className="relative w-4 h-4" aria-hidden="true">
          <img
            className="absolute w-[85.80%] h-[83.86%] top-[16.14%] left-[14.20%]"
            alt=""
            src="/img/vector-6.svg"
          />
        </span>
        <span className="[font-family:'Inter',Helvetica] text-[#4a5e47] text-sm relative w-fit font-normal tracking-[0] leading-[normal]">
          Back to home
        </span>
      </a>
    </header>
  );
};
