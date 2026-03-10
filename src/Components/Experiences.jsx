const STATES = [
  { name: "Bihar", years: "2020 & 2025", type: "Assembly Election", latest: true },
  { name: "Delhi", years: "2015, 2020 & 2025", type: "Assembly Election" },
  { name: "India", years: "2019 & 2024", type: "Lok Sabha Election" },
  { name: "Maharashtra", years: "2019 & 2024", type: "Assembly Election" },
  { name: "Jharkhand", years: "2019 & 2024", type: "Assembly Election" },
  { name: "Rajasthan", years: "2023", type: "Assembly Election" },
  { name: "Uttar Pradesh", years: "2022", type: "Assembly Election" },
  { name: "Uttarakhand", years: "2022", type: "Assembly Election" },
  { name: "Punjab", years: "2022", type: "Assembly Election" },
];

function StateCard({ state }) {
  return (
    <div className="relative bg-white rounded-xl border border-slate-200 p-6 
                    hover:-translate-y-1 hover:shadow-xl transition duration-300">

      {/* Latest Badge */}
      {state.latest && (
        <span className="absolute -top-3 right-4 bg-orange-500 text-white 
                         text-[10px] font-bold px-3 py-1 rounded-full uppercase">
          Latest
        </span>
      )}

      {/* State Name */}
      <h3 className="text-lg font-bold text-slate-800 mb-3">
        {state.name}
      </h3>

      {/* Election Type Badge */}
      <span className="inline-block bg-slate-100 text-slate-700 
                       text-[11px] font-semibold px-3 py-1 
                       rounded-full uppercase tracking-wide mb-4">
        {state.type}
      </span>

      <div className="h-px bg-slate-200 my-3"></div>

      {/* Years */}
      <p className="text-orange-500 font-semibold text-sm">
        {state.years}
      </p>
    </div>
  );
}

export default function OurJourney() {
  return (
    <section className="bg-slate-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">

        {/* Section Tag */}
        <p className="text-orange-500 uppercase tracking-widest text-sm font-semibold mb-3">
          Our Experience
        </p>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Our <span className="text-orange-500">Journey</span>
        </h2>

        {/* Description */}
        <p className="text-slate-400 max-w-xl mx-auto mb-14">
          Trusted by leaders across India, we've successfully managed
          Assembly and Lok Sabha election campaigns in multiple states.
        </p>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {STATES.map((state) => (
            <StateCard key={state.name} state={state} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16">
          <button className="inline-flex items-center gap-2 bg-orange-500 
                             hover:bg-orange-600 px-8 py-3 rounded-full 
                             text-sm font-bold uppercase tracking-wide transition">
            View Complete Journey →
          </button>
        </div>

      </div>
    </section>
  );
}