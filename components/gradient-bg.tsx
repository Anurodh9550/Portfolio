export default function GradientBg() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050910] site-bg">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(62,200,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(62,200,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[#2B6CFF]/20 blur-3xl" />
      <div className="absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-[#3EC8FF]/15 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-[280px] w-[280px] rounded-full bg-[#001830]/80 blur-3xl" />
    </div>
  );
}
