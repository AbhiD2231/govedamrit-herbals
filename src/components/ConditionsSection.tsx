
const conditions = [
  {
    number: "01",
    icon: "🌿",
    name: "General Wellness",
    description: "Explore products and information related to everyday wellness."
  },
  {
    number: "02",
    icon: "⚖️",
    name: "Metabolic Issues",
    description: "Explore information related to metabolic health."
  },
  {
    number: "03",
    icon: "🌱",
    name: "Gut Health",
    description: "Discover information about digestive wellness."
  },
  {
    number: "04",
    icon: "🦴",
    name: "Osteoarthritis",
    description: "Explore information related to joint health."
  },
  {
    number: "05",
    icon: "🌸",
    name: "Infertility",
    description: "Explore information related to reproductive health."
  }
];

export default function ConditionsSection() {
  return (
    <section className="bg-[#F7F7F2] py-20 md:py-24">
      <div className="container-custom">

        {/* SECTION HEADING */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#C9A227]">
            Our Areas of Focus
          </p>

          <h2 className="text-3xl font-bold text-[#1F4E37] md:text-5xl">
            Wellness for Every Stage of Life
          </h2>

          <p className="mt-5 leading-8 text-[#6B756E]">
            Explore the different wellness categories represented
            in the GoVedAmrit Herbals collection.
          </p>

        </div>

        {/* CONDITION CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {conditions.map((condition) => (
            <div
              key={condition.number}
              className="group relative overflow-hidden rounded-2xl border border-[#1F4E37]/10 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="mb-7 flex items-center justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F7F2] text-3xl transition group-hover:bg-[#1F4E37]/10">
                  {condition.icon}
                </div>

                <span className="text-sm font-bold tracking-widest text-[#C9A227]">
                  {condition.number}
                </span>

              </div>

              <h3 className="text-xl font-bold text-[#1F4E37]">
                {condition.name}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#6B756E]">
                {condition.description}
              </p>

              <div className="mt-7 h-1 w-12 rounded-full bg-[#C9A227] transition-all duration-300 group-hover:w-20" />

            </div>
          ))}

        </div>

        {/* DISCLAIMER */}
        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-6 text-[#6B756E]">
          Information on this website is for general educational
          purposes only. Products are not substitutes for professional
          medical advice, diagnosis or treatment.
        </p>

      </div>
    </section>
  );
}
