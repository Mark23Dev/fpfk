import { PlayCircle } from "lucide-react";

const HeroSection = () => {
  return (
    <header className="relative h-[85vh] flex items-center justify-center bg-purple-900 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pt-16">
        <img
          src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop"
          alt="Worship Background"
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-900/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="inline-block py-1 px-4 rounded-full bg-purple-800/50 border border-purple-400 text-purple-100 text-sm font-semibold mb-6 backdrop-blur-sm">
          Welcome to FPFK Rombo
        </span>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          A Place to Belong, <br />
          <span className="text-amber-400">Believe & Become.</span>
        </h1>

        <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join a community dedicated to loving God, serving our neighbors in
          Rombo, and sharing the hope of Jesus Christ.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-amber-500 hover:bg-amber-600 text-white text-lg px-8 py-4 rounded-full font-bold transition shadow-lg transform hover:-translate-y-1">
            Join Us This Sunday
          </button>

          <button className="bg-transparent border-2 border-white hover:bg-white/10 text-white text-lg px-8 py-4 rounded-full font-bold transition flex items-center justify-center gap-2">
            <PlayCircle className="w-5 h-5" />
            Watch Latest Sermon
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
