export default function HeroVideo() {
  const scrollToServices = () => {
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative h-screen flex items-center justify-center text-center text-white"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="bg-[#B08C42]"></div>

      {/* Content */}
      <div className="relative z-10 px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome to Beauty Lounge
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Discover beauty, confidence, and elegance in every detail.
        </p>
        <button
          onClick={scrollToServices}
          className="bg-[#B08C42] text-white px-8 py-3 rounded-full text-lg hover:bg-[#a1823b] transition-all duration-300"
        >
          Discover More
        </button>
      </div>
    </section>
  );
}
