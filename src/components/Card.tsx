import type { LucideIcon } from "lucide-react";


interface CardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
}

export default function Card({ icon: Icon, title, description, gradient = 'from-blue-500 to-cyan-500' }: CardProps) {
  return (
    <div className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200">
      <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
