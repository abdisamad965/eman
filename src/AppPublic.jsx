import Navbar from "./components/Navbar";
import About from "./components/About";
import Services from "./components/Service";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

export default function AppPublic() {
  // Smooth scroll to Services
  const scrollToServices = () => {
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Welcome Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="https://videos.pexels.com/video-files/3183188/3183188-uhd_4096_2160_25fps.mp4"
        ></video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to Beauty Lounge
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Discover luxury, comfort, and care at your fingertips.
          </p>
          <button
            onClick={scrollToServices}
            className="bg-[#B08C42] text-white px-8 py-3 rounded-full text-lg hover:bg-[#a1823b] transition-all duration-300"
          >
            Discover More
          </button>
        </div>
      </section>

      {/* About Section */}
      <About />

      {/* Services Section */}
      <Services />

      {/* Gallery Section */}
      <Gallery />

      {/* Footer */}
      <Footer />
    </div>
  );
}
