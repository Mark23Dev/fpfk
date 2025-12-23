import { ChevronRight } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-24 px-4 bg-purple-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Image Block */}
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-28 h-28 bg-amber-200/60 rounded-full z-0" />

          <img
            src="https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=2070&auto=format&fit=crop"
            alt="Pastor Preaching"
            className="relative z-10 rounded-3xl shadow-2xl w-full object-cover h-[520px]"
          />

          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-xs hidden lg:block">
            <p className="text-purple-900 font-serif text-lg italic">
              “A church alive is worth the drive.”
            </p>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="inline-block text-amber-500 font-semibold uppercase tracking-widest mb-3">
            Who We Are
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-purple-950 mb-6 leading-tight">
            Building a Christ-Centered <br /> Community in Rombo
          </h2>

          <p className="text-purple-800/80 text-lg mb-8 leading-relaxed">
            At FPFK Rombo, we believe in the transformative power of the Gospel.
            Our history is rooted in faith, and our future is focused on growth.
            We are a family of believers passionate about worship, discipleship,
            and community outreach.
          </p>

          {/* Vision Card */}
          <div className="bg-white p-6 rounded-2xl border-l-4 border-amber-500 shadow-sm mb-10">
            <h3 className="font-bold text-xl text-purple-900 mb-2">
              Our Vision
            </h3>
            <p className="text-purple-700 italic leading-relaxed">
              “To be a beacon of light in Kajiado South, raising a generation of
              believers who are spiritually grounded, socially relevant, and
              economically empowered.”
            </p>
          </div>

          {/* CTA */}
          <a
            href="/about"
            className="inline-flex items-center gap-2 text-purple-900 font-semibold hover:text-amber-500 transition"
          >
            Learn More About Our History
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
