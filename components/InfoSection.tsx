import { Clock, MapPin, Calendar } from "lucide-react";

const InfoSection = () => {
  return (
    <section className="absolute z-20 -mt-10 mx-4 md:mx-auto max-w-6xl left-1/2 -translate-x-1/2 w-auto">
      <div className="bg-white shadow-xl rounded-xl p-8 grid md:grid-cols-3 gap-8 border-t-4 border-amber-500">
        
        {/* Service Times */}
        <div className="flex items-start gap-4">
          <div className="bg-purple-50 p-3 rounded-full text-purple-900">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-bold text-xl text-gray-900 mb-1">
              Service Times
            </h3>
            <p className="text-gray-600">
              <strong>Sunday School:</strong> 9:00 AM
            </p>
            <p className="text-gray-600">
              <strong>Main Service:</strong> 10:30 AM
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-4 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
          <div className="bg-purple-50 p-3 rounded-full text-purple-900">
            <MapPin className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-bold text-xl text-gray-900 mb-1">
              Location
            </h3>
            <p className="text-gray-600">Main Road, Rombo</p>
            <p className="text-gray-600 text-sm">
              Next to Rombo Market
            </p>
            <a
              href="#map"
              className="text-purple-700 text-sm font-semibold hover:underline mt-1 inline-block"
            >
              Get Directions →
            </a>
          </div>
        </div>

        {/* Mid-Week */}
        <div className="flex items-start gap-4 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
          <div className="bg-purple-50 p-3 rounded-full text-purple-900">
            <Calendar className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-bold text-xl text-gray-900 mb-1">
              Mid-Week
            </h3>
            <p className="text-gray-600">
              <strong>Wed Prayers:</strong> 5:00 PM
            </p>
            <p className="text-gray-600">
              <strong>Fri Bible Study:</strong> 5:30 PM
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default InfoSection;
