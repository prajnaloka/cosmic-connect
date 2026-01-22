import Link from "next/link";

const signs = [
  { name: "Aries", date: "Mar 21 - Apr 19", icon: "♈" },
  { name: "Taurus", date: "Apr 20 - May 20", icon: "♉" },
  { name: "Gemini", date: "May 21 - Jun 20", icon: "♊" },
  { name: "Cancer", date: "Jun 21 - Jul 22", icon: "♋" },
  // ... (add all 12)
];

export default function ZodiacGrid() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-serif text-center mb-12">
        Choose Your <span className="text-cosmic-gold">Zodiac Sign</span>
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {signs.map((sign) => (
          <Link href={`/horoscope/${sign.name.toLowerCase()}`} key={sign.name} className="group">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 hover:border-cosmic-gold/50 transition-all cursor-pointer text-center group-hover:-translate-y-2 duration-300">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{sign.icon}</div>
              <h3 className="text-xl font-serif font-bold text-white group-hover:text-cosmic-gold">{sign.name}</h3>
              <p className="text-xs text-gray-400 mt-1">{sign.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}