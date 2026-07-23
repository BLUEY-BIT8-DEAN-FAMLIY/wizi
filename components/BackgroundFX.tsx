// Page-wide ambient background effects: aurora gradient, animated grid, and
// a few floating orbs. Pointer-events disabled so it never steals clicks.
export function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-bg-900" />
      <div
        className="absolute -top-1/3 left-1/2 h-[900px] w-[1400px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, #00E0FF55 0%, transparent 50%), radial-gradient(circle at 70% 70%, #7A5BFF55 0%, transparent 55%)',
        }}
      />
      <div className="absolute inset-0 hero-grid opacity-60" />
      <div className="absolute top-[20%] left-[10%] h-72 w-72 rounded-full bg-neon/20 blur-3xl animate-float" />
      <div className="absolute top-[60%] right-[12%] h-80 w-80 rounded-full bg-violet/20 blur-3xl animate-float [animation-delay:1.5s]" />
      <div className="absolute bottom-[5%] left-[40%] h-60 w-60 rounded-full bg-magenta/15 blur-3xl animate-float [animation-delay:3s]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg-900 to-transparent" />
    </div>
  );
}
