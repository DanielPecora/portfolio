export function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="text-[28px] font-semibold tracking-[-0.01em] sm:text-[32px]"
    >
      {children}
    </h2>
  );
}
