const steps = [
  ["Submit Requirements", "Share the commodity, quantity, packing and destination."],
  ["Specification Confirmation", "Agree the grade, quality tolerances, packaging and checks."],
  ["Commercial Quotation", "Review the price, Incoterm, timeline and documentation scope."],
  ["Order Confirmation", "Confirm the order and the agreed payment terms."],
  ["Procurement & Inspection", "Source, grade, check and pack against the agreed specification."],
  ["Documentation & Dispatch", "Prepare the applicable documents and coordinate dispatch."],
  [
    "Shipment Updates",
    "Receive dispatch updates and coordinate shipment milestones with the export team.",
  ],
];

export function ExportProcess({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="sg-process" role="list">
      {steps.map(([title, description], index) => (
        <li key={title}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <strong>{title}</strong>
            {detailed && <p>{description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
