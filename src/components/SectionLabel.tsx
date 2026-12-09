type SectionLabelProps = {
  number: string;
  children: React.ReactNode;
};

export default function SectionLabel({ number, children }: SectionLabelProps) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-label__line" />
      <span>{children}</span>
    </div>
  );
}
