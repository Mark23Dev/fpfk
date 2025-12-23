import { PlayCircle, ChevronRight } from "lucide-react";

const SermonsEventsSection = () => {
  return (
    <section className="py-24 px-4 bg-purple-50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

        {/* Latest Sermon */}
        <div>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h4 className="text-amber-500 font-bold uppercase tracking-wider mb-2">
                Word of God
              </h4>
              <h2 className="text-3xl md:text-4xl font-bold text-purple-950">
                Latest Sermon
              </h2>
            </div>
            <a
              href="#"
              className="text-purple-700 hover:text-purple-950 text-sm font-medium hidden sm:block"
            >
              View Archive
            </a>
          </div>

          <div className="group relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer transform hover:scale-105 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1510936111840-65e151ad71bb?q=80&w=2090&auto=format&fit=crop"
              alt="Sermon Thumbnail"
              className="w-full h-auto object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent group-hover:from-black/50 transition flex items-center justify-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border-2 border-white group-hover:scale-110 transition">
                <PlayCircle className="w-10 h-10 fill-white" />
              </div>
            </div>

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
              <h3 className="text-2xl font-bold mb-1">
                Walking in Divine Purpose
              </h3>
              <p className="text-gray-300 text-sm">Pastor John Doe • Ephesians 2:10</p>
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h4 className="text-amber-500 font-bold uppercase tracking-wider mb-2">
                Get Involved
              </h4>
              <h2 className="text-3xl md:text-4xl font-bold text-purple-950">
                Upcoming Events
              </h2>
            </div>
            <a
              href="#"
              className="text-purple-700 hover:text-purple-950 text-sm font-medium hidden sm:block"
            >
              Full Calendar
            </a>
          </div>

          <div className="space-y-6">
            {[
              {
                date: "DEC 24",
                title: "Christmas Eve Candlelight Service",
                time: "6:00 PM - 8:00 PM",
                location: "Main Sanctuary",
              },
              {
                date: "JAN 05",
                title: "New Year Thanksgiving",
                time: "10:00 AM",
                location: "Main Sanctuary",
              },
              {
                date: "JAN 12",
                title: "Youth Conference 2026",
                time: "All Day",
                location: "Youth Hall",
              },
            ].map((event) => (
              <div
                key={event.title}
                className="flex gap-4 p-5 rounded-2xl border border-gray-100 hover:shadow-lg hover:border-amber-300 transition bg-white group cursor-pointer transform hover:-translate-y-1"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-purple-100 rounded-lg flex flex-col items-center justify-center text-purple-900 font-bold">
                  <span className="text-xs uppercase text-amber-500">{event.date.split(" ")[0]}</span>
                  <span className="text-2xl">{event.date.split(" ")[1]}</span>
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-lg text-purple-950 group-hover:text-amber-500 transition">
                    {event.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-2">
                    {event.time} • {event.location}
                  </p>
                </div>
                <div className="flex items-center text-gray-400">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default SermonsEventsSection;
