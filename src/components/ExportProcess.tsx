const steps = [
  ["Submit requirements", "Share the commodity, quantity, packing and destination."],
  ["Specification confirmation", "Agree the grade, quality tolerances, packaging and checks."],
  ["Commercial quotation", "Review the price, Incoterm, timeline and documentation scope."],
  ["Order confirmation", "Confirm the order and the agreed payment terms."],
  ["Procurement & inspection", "Source, grade, check and pack against the agreed specification."],
  ["Documentation & dispatch", "Prepare the applicable documents and coordinate dispatch."],
  ["Shipment updates", "Receive dispatch updates and coordinate milestones with the export team."],
];

/* The 7-step horizontal timeline, rendered on the home page and the /export-process
   route. Keeps the exact `detailed` prop: when true, descriptions show. */
export function ExportProcess({ detailed = false }: { detailed?: boolean }) {
  return (
    <>
      <style>{`
        .sg-process {
          list-style: none; margin: 28px 0 0; padding: 0;
          display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 14px;
        }
        .sg-process li {
          position: relative; padding: 18px 14px 16px;
          border: 1px solid var(--sg-border);
          border-top: 2px solid var(--sg-green);
          border-radius: 3px;
          background: var(--sg-card, #fffdf7);
        }
        .sg-process li span {
          display: inline-flex; align-items: center; justify-content: center;
          width: 30px; height: 30px; margin-bottom: 12px;
          border: 1px solid var(--sg-gold);
          border-radius: 2px;
          font: 700 12px/1 var(--sg-serif);
          font-variant-numeric: tabular-nums;
          color: var(--sg-gold-text);
          background: var(--sg-ivory);
        }
        .sg-process li strong {
          display: block; font: 700 14px/1.35 var(--sg-serif); color: var(--sg-ink);
        }
        .sg-process li p { margin: 6px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--sg-muted); }
        @media (max-width: 1180px) {
          .sg-process { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        }
        @media (max-width: 767px) {
          .sg-process { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 480px) {
          .sg-process { grid-template-columns: 1fr; }
        }
      `}</style>
      <ol className="sg-process" role="list">
        {steps.map(([title, description], index) => (
          <li key={title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <strong>{title}</strong>
            {detailed && <p>{description}</p>}
          </li>
        ))}
      </ol>
    </>
  );
}
