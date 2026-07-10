const items = [
  'AI Agents', 'Workflow Automation', 'Generative AI', 'Product Engineering',
  'UX/UI Design', 'MVP Development', 'Machine Learning', 'Cloud & DevOps',
  'Enterprise Transformation', 'Brand Identity', 'Mobile Development', 'API Engineering',
  'Design Systems', 'Legacy Modernization', 'Data Analytics', 'Cybersecurity',
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-b border-brand-line bg-brand-black py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-6 flex items-center gap-3 text-sm font-medium text-white/50">
            <span className="h-1 w-1 rounded-full bg-brand-blue" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
