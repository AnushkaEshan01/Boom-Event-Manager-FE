interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
}

export default function SectionWrapper({ children, className = '', gradient = false }: SectionWrapperProps) {
  return (
    <section
      className={`relative py-20 px-4 sm:px-6 lg:px-8 ${
        gradient ? 'bg-gradient-to-b from-gray-50 to-white' : ''
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
