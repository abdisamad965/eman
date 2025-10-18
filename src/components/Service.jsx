import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const servicesData = [
  {
    title: "Hair Dressing",
    items: [
      "Blow Dry & Styling",
      "Silk Press",
      "Braiding",
      "Hair Coloring",
      "Relaxing & Treatment",
    ],
  },
  {
    title: "Hair Extensions",
    items: [
      "Weave Installation",
      "Wig Customization",
      "Tape-Ins",
      "Microlinks",
      "Weave Maintenance",
    ],
  },
  {
    title: "Therapeutic Massage",
    items: [
      "Full Body Massage",
      "Hot Stone Massage",
      "Swedish Massage",
      "Aromatherapy",
      "Deep Tissue Massage",
    ],
  },
  {
    title: "Nails",
    items: [
      "Manicure",
      "Pedicure",
      "Acrylic Extensions",
      "Gel Polish",
      "Nail Art Design",
    ],
  },
  {
    title: "Natural Hair",
    items: [
      "Twist Outs",
      "Loc Maintenance",
      "Hair Treatment",
      "Cornrows",
      "Protective Styles",
    ],
  },
  {
    title: "Barbering Services",
    items: [
      "Classic Haircuts",
      "Fade & Line Up",
      "Beard Trimming",
      "Hot Towel Shave",
      "Kids Haircuts",
    ],
  },
];

export default function Services() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="services"
      className="bg-[#F5F5DC] text-[#333] py-20 px-6 md:px-16"
    >
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center text-[#B08C42] mb-12">
          Our Services
        </h2>

        <div className="space-y-6">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="border border-[#B08C42]/30 rounded-2xl shadow-md bg-white"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex justify-between items-center px-6 py-4 text-lg font-semibold text-[#13643B] hover:text-[#B08C42] transition"
              >
                {service.title}
                {openIndex === index ? (
                  <ChevronUp size={24} />
                ) : (
                  <ChevronDown size={24} />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-4 text-gray-700 animate-fadeIn">
                  <ul className="list-disc ml-6 space-y-2">
                    {service.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
