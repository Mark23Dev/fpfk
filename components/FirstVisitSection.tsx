import { Coffee, Users, Heart } from "lucide-react";

const FirstVisitSection = () => {
  return (
    <section
      className="py-24 px-4 relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2070&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-purple-900/70"></div>

      <div className="relative max-w-7xl mx-auto text-center text-white">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Planning Your First Visit?
        </h2>

        <p className="max-w-2xl mx-auto mb-16 leading-relaxed">
          We know visiting a new church can feel uncertain. Our goal is to make
          your first experience at FPFK Rombo warm, clear, and welcoming.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Warm Welcome */}
          <div className="bg-white bg-opacity-90 text-purple-950 p-8 rounded-2xl shadow-sm hover:shadow-md transition">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Coffee className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-3">Warm Welcome</h3>
            <p>
              Expect friendly faces at the door. Our welcome team is ready to
              guide you, answer questions, and help you feel at home.
            </p>
          </div>

          {/* Come As You Are */}
          <div className="bg-white bg-opacity-90 text-purple-950 p-8 rounded-2xl shadow-sm hover:shadow-md transition">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-3">Come As You Are</h3>
            <p>
              You are welcome here just as you are. What matters most to us is
              your presence.
            </p>
          </div>

          {/* Kids Ministry */}
          <div className="bg-white bg-opacity-90 text-purple-950 p-8 rounded-2xl shadow-sm hover:shadow-md transition">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-3">Kids Ministry</h3>
            <p>
              We offer a safe, engaging Sunday School program where children
              learn, grow, and enjoy church in a caring environment.
            </p>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-14">
          <button className="bg-amber-500 text-purple-950 px-8 py-3 rounded-full font-semibold hover:bg-amber-600 transition">
            Let Us Know You’re Coming
          </button>
        </div>
      </div>
    </section>
  );
};

export default FirstVisitSection;
