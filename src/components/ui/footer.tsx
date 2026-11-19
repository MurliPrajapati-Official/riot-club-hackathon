import { DIcons } from "dicons";

function handleScrollTop() {
  window.scroll({ top: 0, behavior: "smooth" });
}

// Back-to-top pill. The site is dark-only, so the original
// light/dark toggle buttons are dropped.
const ScrollTopPill = () => {
  return (
    <div className="flex items-center justify-center">
      <button
        type="button"
        onClick={handleScrollTop}
        className="group flex items-center gap-2 rounded-full border border-dotted border-white/15 bg-white/[0.03] py-1.5 pl-1.5 pr-4 text-xs text-[#777b83] transition-colors hover:border-[#b8ff00]/40 hover:text-[#ededed]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#b8ff00] text-[#090a0c] transition-transform duration-300 group-hover:-translate-y-0.5">
          <DIcons.ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
        Back to top
      </button>
    </div>
  );
};

export default ScrollTopPill;
