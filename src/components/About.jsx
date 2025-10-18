export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F5F5DC] text-[#333] py-20 px-6 md:px-16"
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Image */}
        <div className="md:w-1/2">
          <img
            src="https://th.bing.com/th/id/OIP.-gI6PyzT-OXKvhkJf-9a3AHaE8?w=297&h=198&c=7&r=0&o=7&pid=1.7&rm=300"
            alt="Beauty Lounge Interior"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>

        {/* Text */}
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-[#B08C42] mb-6">
            About Beauty Lounge
          </h2>
          <p className="text-lg leading-relaxed mb-6">
            At <span className="font-semibold">Beauty Lounge</span>, we bring
            out your natural beauty through modern hair, nail, and skincare
            artistry. Our expert team is dedicated to making every visit an
            experience of relaxation, style, and rejuvenation.
          </p>
          <p className="text-lg leading-relaxed">
            From soothing massages to glamorous makeovers, we blend comfort with
            luxury — ensuring you leave looking and feeling your absolute best.
          </p>
        </div>
      </div>
    </section>
  );
}
