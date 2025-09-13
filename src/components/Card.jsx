import React from "react";
import { Link } from "react-router-dom";
import { Cpu, Database, Receipt, Scan } from "lucide-react";

function Card() {
  const cards = [
    {
      name: "Quantum Core",
      price: "$250",
      desc: "Next-gen processor for hyper-fast billing.",
      icon: <Cpu size={36} />,
    },
    {
      name: "Neon Ledger",
      price: "$120",
      desc: "Smart storage for futuristic inventories.",
      icon: <Database size={36} />,
    },
    {
      name: "Cyber Receipt",
      price: "$80",
      desc: "Digital receipts powered by AI verification.",
      icon: <Receipt size={36} />,
    },
    {
      name: "Plasma Scanner",
      price: "$300",
      desc: "Scans products with lightning precision.",
      icon: <Scan size={36} />,
    },
  ];

  return (
    <section className="relative px-8 py-20 font-[Orbitron] bg-gradient-to-b from-[#130731] via-[#1a132d] to-black min-h-screen overflow-hidden">

      {/* Shared Radial Glow from Hero */}
      <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_55%_46%,rgba(168,85,247,0.18),transparent_70%)] pointer-events-none z-0" />

      {/* Subtle Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:66px_66px] pointer-events-none z-0" />

      {/* Optional: Light Currency Icons again for consistency */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-5">
        <div className="absolute top-20 left-10 text-purple-400">
          <Cpu size={80} />
        </div>
        <div className="absolute bottom-28 right-20 text-purple-300">
          <Scan size={75} />
        </div>
      </div>

      <h2 className="max-w-5xl mx-auto text-center text-5xl font-extrabold mb-16 tracking-tight
        text-transparent bg-clip-text bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] z-10 relative">
        Featured Tech
      </h2>

      {/* Cards Grid */}
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto justify-items-center relative z-10">
        {cards.map((card, i) => (
          <div
            key={i}
            className="p-6 w-[230px] h-[320px] rounded-2xl
              bg-gradient-to-br from-[#201342] via-[#161021] to-[#101820]
              border border-purple-800/30
              shadow-[0_0_30px_rgba(193,124,255,0.15)]
              backdrop-blur-sm
              transition transform hover:-translate-y-3 hover:scale-105 duration-300
              flex flex-col justify-between"
          >
            <div className="flex flex-col items-center text-[#c17cff]">
              <div className="p-4 rounded-xl bg-gradient-to-tr from-[#271c49]/70 to-[#5637a6]/30 border border-purple-700/30 shadow-inner mb-4">
                {card.icon}
              </div>
              <h3 className="text-xl font-extrabold bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] bg-clip-text text-transparent">
                {card.name}
              </h3>
              <p className="mt-2 text-purple-300 text-md font-semibold">Price: {card.price}</p>
            </div>
            <p className="text-sm mt-4 text-purple-200/90 leading-relaxed text-center">
              <span className="text-[#c17cff] font-semibold">Description:</span> {card.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="mt-20 flex justify-center relative z-10">
        <Link
          to="/products"
          className="px-8 py-4 text-lg rounded-full font-extrabold tracking-wide
            bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2]
            hover:from-[#c17cff] hover:to-[#7e42e2]
            text-white shadow-lg hover:shadow-purple-500/50
            transition transform hover:scale-110 duration-300"
        >
          Explore Catalog ⚡
        </Link>
      </div>
    </section>
  );
}

export default Card;
