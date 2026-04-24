import { Link } from "react-router-dom";
import { Camera } from "lucide-react";

export default function Navbar() {
  return (
   <div className="w-full bg-[#111112] py-3 sticky top-0 z-50">

      <div className="mx-auto w-[95%] max-w-7xl flex items-center justify-between px-8 py-5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-[#D2FF00] p-2 rounded-xl text-black">
            <Camera size={18} />
          </div>
          <span className="text-white tracking-widest font-bold">
            FRAMEDESK
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex gap-8 text-sm tracking-widest text-gray-400">

          <Link to="/studio" className="hover:text-[#D2FF00] transition">
            STUDIO
          </Link>

        <Link to="/client" className="hover:text-[#D2FF00] transition">
  CLIENT
</Link>

          <Link to="/ai" className="hover:text-[#D2FF00] transition">
            AI
          </Link>

          <Link to="/workflow" className="hover:text-[#D2FF00] transition">
            WORKFLOW
          </Link>

        </div>

      </div>
    </div>
  );
}