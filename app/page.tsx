import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex-1 w-full flex flex-col justify-center items-center gap-15 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.6),rgba(0,0,0,0.6)),url('/zoo-background.jpg')] bg-cover bg-center bg-no-repeat">
        <h3 className="leading-relaxed font-playfair tracking-wide w-96 text-amber-50/90 italic">
          Välkommen till djurparken, här kan du mata alla möjliga djur från
          exotiska vandrande pinnar till husdjursvänner som katter och hundar.
          Vi hoppas att du trivs här där du får möjlighet att lära känna djuren
          online. Här kan du läsa på om de olika djuren samt ge dem mat i
          realtid även om du inte har möjlighet att besöka djurparken fysiskt!
        </h3>
        <Link
          className="bg-orange-200 hover:bg-orange-300 p-3 rounded-lg text-teal-950 "
          href={"/DinaDjur"}
        >
          Vidare till djuren!
        </Link>
      </div>
    </>
  );
}
