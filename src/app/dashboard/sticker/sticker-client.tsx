"use client";

export default function StickerPrintControls({
  displayName,
  qrSrc,
  host,
}: {
  displayName: string;
  qrSrc: string;
  host: string;
}) {
  return (
    <>
      <button
        type="button"
        className="no-print mb-10 rounded bg-[#E8402A] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F0EDE6] transition hover:bg-[#cf3925]"
        style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        onClick={() => window.print()}
      >
        Printează
      </button>

      <div
        className="inline-flex items-center gap-3 rounded-md border-[1.5px] border-[#333] bg-[#0A0A0A] p-3 print:border-black print:bg-white"
        style={{ width: "100mm", height: "50mm" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={qrSrc}
          alt=""
          className="h-[calc(50mm-24px)] w-[calc(50mm-24px)] shrink-0 rounded bg-[#F0EDE6] print:h-[44mm] print:w-[44mm]"
        />
        <div className="min-w-0 flex-1">
          <span
            className="block text-[8pt] font-semibold uppercase leading-tight tracking-[0.14em] text-[#E8402A] print:text-black"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
          >
            Scanează pentru date urgență
          </span>
          <span
            className="mt-0.5 block truncate text-[13pt] font-bold uppercase leading-tight text-[#F0EDE6] print:text-black"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
          >
            {displayName}
          </span>
          <span className="mt-0.5 block text-[8pt] uppercase tracking-[0.1em] text-[#555] print:text-gray-700">
            {host}
          </span>
        </div>
      </div>
    </>
  );
}
