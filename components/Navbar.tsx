import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-purple-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Church Name */}
        <div className="flex text-xl font-semibold tracking-wide items-center space-x-3">
          <img src="/fpfk-logo.png" alt="" className="h-10" />
          <Link href="/" className="hover:text-purple-200 transition">
            FPFK Rombo
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-10 text-base font-medium">
          <Link href="/" className="hover:text-yellow-300 transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-yellow-300 transition">
            About
          </Link>
          <Link href="/sermons" className="hover:text-yellow-300 transition">
            Sermons
          </Link>
          <Link href="/ministries" className="hover:text-yellow-300 transition">
            Ministries
          </Link>
          <Link href="/events" className="hover:text-yellow-300 transition">
            Events
          </Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">
            Contact
          </Link>
        </div>

        {/* Call to Action (optional but recommended) */}
        <div className="hidden md:block">
          <Link
            href="/give"
            className="rounded-lg bg-yellow-400 px-5 py-2 text-purple-900 font-semibold hover:bg-yellow-300 transition"
          >
            Give
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
