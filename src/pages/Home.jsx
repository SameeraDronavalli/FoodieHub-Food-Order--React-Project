
import bannerImage from "../assets/banner.png";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center text-white px-6 md:px-16 lg:px-24 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 scale-105 hover:scale-110"
        style={{ backgroundImage: `url(${bannerImage})` }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight drop-shadow-md animate-fadeInUp">
          Order Your Favourite Food Here
        </h1>

        <button
          onClick={() => navigate("/menu")}
          className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 active:scale-95 transition-all duration-300"
        >
          View Menu
        </button>
      </div>
    </section>
  );
}
