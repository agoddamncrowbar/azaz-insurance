import { Target } from "lucide-react";

export default function MissionSection() {
  return (
    <div className="mt-24 relative bg-gradient-to-br from-white via-blue-50/40 to-blue-100/20 rounded-3xl shadow-2xl p-12 text-center overflow-hidden">
      {/* Decorative Accent Bar */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-blue-600 rounded-full"></div>

      {/* Centered Icon */}
      <div className="flex justify-center mb-6">
        <div className="bg-blue-600/10 p-4 rounded-full shadow-inner">
          <Target className="text-blue-600 w-10 h-10" />
        </div>
      </div>

      {/* Mission Title */}
      <h3 className="text-4xl font-bold text-gray-800 mb-6 tracking-tight">
        Our <span className="text-blue-600">Mission</span>
      </h3>

      {/* Mission Text */}
      <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
        To empower individuals and businesses to live confidently, knowing they are 
        protected against life’s uncertainties — with{" "}
        <span className="text-blue-600 font-semibold">trust</span>,{" "}
        <span className="text-blue-600 font-semibold">care</span>, and{" "}
        <span className="text-blue-600 font-semibold">service excellence</span>.
      </p>

      {/* Gentle Glow Animation */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-200/10 via-transparent to-transparent animate-pulse rounded-3xl pointer-events-none"></div>
    </div>
  );
}
