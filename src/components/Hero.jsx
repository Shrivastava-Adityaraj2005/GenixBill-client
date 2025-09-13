import React from "react";
import logo from "../assets/logo.png";
import { DollarSign, Euro, PoundSterling, JapaneseYen, Cpu, Database, Receipt, Scan } from "lucide-react";
import { Link } from "react-router-dom";

function Hero() {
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
    <div className="font-['Share Tech Mono',monospace] bg-gradient-to-b from-[#130731] via-[#1a132d] to-black text-purple-200 min-h-screen relative overflow-hidden">

      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex flex-col items-center justify-center text-center overflow-hidden px-8">

        {/* Light Currency Icons Background */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-5 text-purple-400">
          <div className="absolute top-20 left-10 animate-fadeInSlow">
            <DollarSign size={80} />
          </div>
          <div className="absolute top-40 right-20 text-purple-300 opacity-40 animate-fadeInSlow delay-200">
            <Euro size={70} />
          </div>
          <div className="absolute bottom-28 left-24 animate-fadeInSlow delay-400">
            <PoundSterling size={90} />
          </div>
          <div className="absolute bottom-20 right-12 text-purple-300 opacity-40 animate-fadeInSlow delay-600">
            <JapaneseYen size={75} />
          </div>
        </div>

        

        {/* Matte subtle radial glow */}
        <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_55%_46%,rgba(168,85,247,0.18),transparent_70%)] pointer-events-none"></div>

        {/* Soft grid lines for tech feel */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.050)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.050)_1px,transparent_1px)] bg-[size:66px_66px] pointer-events-none"></div>

        {/* Matte Glass Logo */}
        <div className="p-6 rounded-2xl bg-black/30 backdrop-blur-md border border-purple-700/40 shadow-[0_0_35px_rgba(168,85,247,0.2)] mb-4 z-10 animate-slideDown">
          <img 
            src={logo}
            alt="GenixBill"
            className="w-32 md:w-40 lg:w-48 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.25)] border border-purple-500/40"
          />
        </div>

        {/* App Title with Gradient */}
        <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-[0.25em]
          text-transparent bg-clip-text bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2]
          drop-shadow-[0_0_15px_rgba(168,85,247,0.3)] z-10 animate-slideUp">
          GenixBill
        </h1>

        {/* Subtitle with Highlight */}
        <p className="mt-4 text-lg md:text-2xl max-w-2xl px-4 font-light z-10 animate-fadeIn">
          The <span className="text-[#c17cff] font-semibold">next-gen</span> way to manage
          <span className="text-[#81dbfe] font-semibold"> billing </span>
          & <span className="text-[#7e42e2] font-semibold">inventory</span>.
        </p>
      </section>

      {/* Cards Section */}
      <section className="px-8 py-20 min-h-screen max-w-7xl mx-auto">
        <h2 className="text-center text-5xl font-extrabold mb-16 tracking-tight
          text-transparent bg-clip-text bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] animate-slideUp">
          Featured Tech
        </h2>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 justify-items-center">
          {cards.map((card, i) => (
            <div
              key={i}
              className="p-6 w-[230px] h-[320px] rounded-2xl
                bg-gradient-to-br from-[#201342] via-[#161021] to-[#101820]
                border border-purple-800/30
                shadow-md
                transition-transform transform hover:-translate-y-3 hover:scale-105 duration-300
                flex flex-col justify-between animate-fadeInUp"
              style={{ animationDelay: `${i * 150}ms` }}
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

        <div className="mt-20 flex justify-center">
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

      {/* Animations CSS */}
      <style>
        {`
          @keyframes fadeInSlow {
            0% { opacity: 0; }
            100% { opacity: 0.4; }
          }
          .animate-fadeInSlow {
            animation: fadeInSlow 3s ease-in forwards;
          }

          @keyframes slideDown {
            0% { opacity: 0; transform: translateY(-20px);}
            100% { opacity: 1; transform: translateY(0);}
          }
          .animate-slideDown {
            animation: slideDown 1s ease-out forwards;
          }

          @keyframes slideUp {
            0% { opacity: 0; transform: translateY(20px);}
            100% { opacity: 1; transform: translateY(0);}
          }
          .animate-slideUp {
            animation: slideUp 1s ease-out forwards;
          }

          @keyframes fadeIn {
            0% { opacity: 0;}
            100% { opacity: 1;}
          }
          .animate-fadeIn {
            animation: fadeIn 2s ease forwards;
          }

          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(15px);}
            100% { opacity: 1; transform: translateY(0);}
          }
          .animate-fadeInUp {
            animation: fadeInUp 0.7s ease forwards;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 1;}
            50% { transform: translateY(-10px) translateX(5px); opacity: 0.6;}
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}

export default Hero;
