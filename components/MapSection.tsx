const MapSection = () => {
  return (
    <section id="map" className="relative h-[500px] md:h-[600px]">
      
      {/* Google Map Embed */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.123456789!2d37.555!3d-2.123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1823xxxxxxx!2sFPFK%20Rombo%20Church!5e0!3m2!1sen!2ske!4v1699999999999!5m2!1sen!2ske"
        className="absolute inset-0 w-full h-full border-0"
        allowFullScreen
        loading="lazy"
        title="FPFK Rombo Location"
      ></iframe>

      {/* Overlay for darkening map slightly */}
      <div className="absolute inset-0 bg-purple-900/20"></div>

      {/* Contact Card */}
      <div className="absolute top-1/2 left-4 md:left-20 transform -translate-y-1/2 bg-white p-8 rounded-2xl shadow-2xl max-w-sm backdrop-blur-md">
        <h3 className="text-xl font-bold text-purple-950 mb-4">Find Us</h3>
        <p className="text-gray-700 mb-2"><strong>FPFK Rombo Church</strong></p>
        <p className="text-gray-600 mb-6">
          P.O Box 123, Rombo<br />
          Kajiado South, Kenya
        </p>
        <div className="space-y-3">
          <a
            href="tel:+254700000000"
            className="block text-gray-700 hover:text-purple-900 transition flex items-center gap-3"
          >
            <span className="bg-amber-100 p-2 rounded-full text-amber-600 text-sm">📞</span> +254 700 000 000
          </a>
          <a
            href="mailto:info@fpfkrombo.org"
            className="block text-gray-700 hover:text-purple-900 transition flex items-center gap-3"
          >
            <span className="bg-amber-100 p-2 rounded-full text-amber-600 text-sm">✉️</span> fpfkrombo@gmail.com
          </a>
        </div>
      </div>

    </section>
  );
};

export default MapSection;
