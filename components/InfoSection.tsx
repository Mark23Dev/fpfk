import { Clock, MapPin, Calendar } from "lucide-react";

const InfoSection = () => {
  return (
    <section className="relative z-30 mt-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid gap-8 md:grid-cols-3">

        {/* Service Times */}
        <div className="flex flex-col md:flex-row items-start gap-4 bg-white rounded-2xl shadow-lg p-6 border-t-4 border-amber-500 hover:shadow-2xl transition transform hover:-translate-y-1">
          <div className="bg-purple-50 p-4 rounded-full text-purple-900 flex-shrink-0">
            <Clock className="w-8 h-8" />
          </div>
          <div className="mt-2 md:mt-0">
            <h3 className="font-bold text-xl text-gray-900 mb-2">Service Times</h3>
            <p className="text-gray-600"><strong>Sunday School:</strong> 7:00 AM</p>
            <p className="text-gray-600"><strong>Main Service:</strong> 9:00 AM</p>
          </div>
        </div>

        {/* Location */}
        <div className="flex flex-col md:flex-row items-start gap-4 bg-white rounded-2xl shadow-lg p-6 border-t-4 md:border-t-0 md:border-l border-gray-100 hover:shadow-2xl transition transform hover:-translate-y-1">
          <div className="bg-purple-50 p-4 rounded-full text-purple-900 flex-shrink-0">
            <MapPin className="w-8 h-8" />
          </div>
          <div className="mt-2 md:mt-0">
            <h3 className="font-bold text-xl text-gray-900 mb-2">Location</h3>
            <p className="text-gray-600">Main Road, Rombo</p>
            <p className="text-gray-600 text-sm">Near Rombo River</p>
            <a href="#map" className="text-purple-700 font-semibold text-sm hover:underline mt-1 inline-block">
              Get Directions →
            </a>
          </div>
        </div>

        {/* Mid-Week */}
        <div className="flex flex-col md:flex-row items-start gap-4 bg-white rounded-2xl shadow-lg p-6 border-t-4 md:border-t-0 md:border-l border-gray-100 hover:shadow-2xl transition transform hover:-translate-y-1">
          <div className="bg-purple-50 p-4 rounded-full text-purple-900 flex-shrink-0">
            <Calendar className="w-8 h-8" />
          </div>
          <div className="mt-2 md:mt-0">
            <h3 className="font-bold text-xl text-gray-900 mb-2">Mid-Week</h3>
            <p className="text-gray-600"><strong>Wed Prayers:</strong> 9:00 AM - 4:00 PM</p>
            <p className="text-gray-600"><strong>Tue & Fri Youth Service:</strong> 8:00 PM - 10:00 PM</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default InfoSection;
