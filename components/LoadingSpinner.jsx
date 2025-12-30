export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse delay-700" />

      {/* Loader */}
      <div className="relative flex items-center justify-center">
        
        {/* Outer Ring */}
        <div className="absolute w-40 h-40 rounded-full border border-white/10 animate-spin-slow" />

        {/* Middle Ring */}
        <div className="absolute w-28 h-28 rounded-full border border-white/20 animate-spin-reverse" />

        {/* Core */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-2xl animate-core">
          <div className="w-full h-full rounded-full bg-white/20 backdrop-blur-md" />
        </div>
      </div>

      {/* Text */}
      <p className="absolute bottom-20 text-sm tracking-[0.3em] uppercase text-white/60 animate-fade">
        Please Wait, Loading... 
      </p>
    </div>
  );
}

