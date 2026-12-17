'use client';

import React from 'react';
import Link from 'next/link';
import BlogArticleLayout from '@/components/ui/BlogArticleLayout';

export default function BlogPost() {
  return (
    <BlogArticleLayout
      image="/images/blog_pricing.jpg"
      titleSr="Kako se formira cena elektroinstalacionih radova?"
      titleEn="How Is the Cost of Electrical Installation Works Calculated?"
      readTimeSr="4 min čitanja"
      readTimeEn="4 min read"
      contentSr={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Kada investitor ili vlasnik objekta planira elektroinstalacione radove, jedno od prvih pitanja je: <strong className="text-white">Koliko će radovi koštati?</strong>
          </p>
          <p className="mb-6">Međutim, elektroinstalacije nisu usluga kod koje postoji jedna univerzalna cena po kvadratnom metru. Konačna vrednost zavisi od velikog broja faktora, od namene objekta i obima radova do vrste materijala i tehničkih zahteva.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Od čega zavisi cena?</h2>
          <p className="mb-6">Na cenu najviše utiču:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>vrsta i namena objekta;</li>
            <li>površina i složenost objekta;</li>
            <li>obim elektroinstalacija;</li>
            <li>broj i vrsta priključaka;</li>
            <li>količina i vrsta materijala;</li>
            <li>rasveta;</li>
            <li>sistemi slabe struje;</li>
            <li>gromobranska zaštita i uzemljenje;</li>
            <li>razvodni ormari i oprema;</li>
            <li>uslovi izvođenja;</li>
            <li>projektna dokumentacija i tehnički zahtevi.</li>
          </ul>
          <p className="mb-6">Zbog toga dve hale iste površine ne moraju imati ni približno istu cenu elektroinstalacionih radova.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Površina objekta nije jedini kriterijum</h2>
          <p className="mb-6">Kvadratura može biti jedan od početnih podataka, ali sama po sebi nije dovoljna za formiranje kvalitetne ponude.</p>
          <p className="mb-6">Na primer, poslovni prostor od 1.000 m² sa kancelarijama nema iste potrebe kao proizvodna hala iste površine u kojoj se koriste mašine, proizvodna oprema i sistemi većih kapaciteta.</p>
          <p className="mb-6">Kod industrijskih objekata raspored opreme, potrebna snaga i način korišćenja prostora mogu značajno uticati na obim elektroinstalacija.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Materijal je važan deo ponude</h2>
          <p className="mb-6">Kvalitet i vrsta materijala direktno utiču na ukupnu vrednost radova.</p>
          <p className="mb-6">U ponudi se mogu naći kablovi i provodnici, razvodni ormari, zaštitni elementi, utičnice i prekidači, rasvetna tela, oprema za slabu struju i drugi elementi sistema.</p>
          <p className="mb-6">Zato je važno da ponuda jasno definiše šta je uključeno u cenu.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Rad i materijal</h2>
          <p className="mb-6">Kod elektroinstalacionih radova ukupna vrednost najčešće obuhvata kombinaciju materijala i rada.</p>
          <p className="mb-6">U zavisnosti od dogovora, izvođač može preuzeti nabavku kompletnog materijala ili se materijal može nabavljati prema dogovoru sa investitorom.</p>
          <p className="mb-6">Najvažnije je da pre početka radova bude jasno definisano šta ponuda obuhvata.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Projektna dokumentacija olakšava formiranje ponude</h2>
          <p className="mb-6">Kod većih projekata, posebno poslovnih i industrijskih objekata, projektna dokumentacija i predmer predstavljaju važnu osnovu za pripremu ponude.</p>
          <p className="mb-6">Na taj način moguće je preciznije definisati količine, obim radova i potrebnu opremu.</p>
          <p className="mb-6">Za manje radove ponuda se može formirati i na osnovu opisa radova i uvida u postojeće stanje.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Zašto dve ponude mogu imati različitu cenu?</h2>
          <p className="mb-6">Različita cena ne znači automatski da je jedna ponuda bolja ili lošija. Potrebno je uporediti šta je konkretno uključeno u svaku ponudu:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>koji materijal se koristi;</li>
            <li>koji obim radova je predviđen;</li>
            <li>da li su uključeni rad i materijal;</li>
            <li>da li su uključeni sistemi slabe struje;</li>
            <li>da li je obuhvaćena rasveta;</li>
            <li>da li su uključeni gromobranska zaštita i uzemljenje;</li>
            <li>da li su predviđena ispitivanja i završni radovi.</li>
          </ul>
          <p className="mb-6">Tek kada se uporede isti ili približno isti uslovi, moguće je realno porediti cene.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Najjeftinija ponuda nije uvek najpovoljnija</h2>
          <p className="mb-6">Kod elektroinstalacija cena ne bi trebalo da bude jedini kriterijum. Instalacije ostaju deo objekta dugi niz godina. Kvalitet materijala, način izvođenja, stručnost izvođača i mogućnost budućeg servisa mogu biti mnogo važniji od male početne razlike u ceni.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">Kako BHM Energy priprema ponudu?</h2>
            <p className="mb-6 relative z-10">BHM Energy najpre sagleda vrstu objekta, obim radova i tehničke zahteve.</p>
            <p className="mb-6 relative z-10">Kod većih projekata analiziramo dostupnu projektnu dokumentaciju, predmer i druge relevantne informacije kako bi ponuda što preciznije odgovarala stvarnom obimu posla.</p>
            <p className="mb-6 relative z-10">Za manje radove procena se može izvršiti na osnovu opisa potrebnih radova i uvida u stanje na objektu.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Želite konkretnu ponudu za vaš objekat?</p>
            <p className="mb-6 relative z-10">Pošaljite nam projekat, predmer ili osnovne informacije o radovima koje planirate i kontaktiraćemo vas radi dogovora.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Zatražite ponudu</Link>
            </div>
          </div>
        </>
      }
      contentEn={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            When an investor or property owner plans electrical works, one of the first questions is: <strong className="text-white">How much will it cost?</strong>
          </p>
          <p className="mb-6">However, electrical installations do not have a single universal price per square meter. The final cost depends on numerous factors — from facility type and scope of work to materials and technical requirements.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">What Determines the Price?</h2>
          <p className="mb-6">The main factors influencing cost are:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>type and purpose of the facility;</li>
            <li>size and complexity of the building;</li>
            <li>total scope of electrical works;</li>
            <li>number and type of outlets and connections;</li>
            <li>quantity and brand/quality of materials;</li>
            <li>lighting systems;</li>
            <li>low-voltage systems;</li>
            <li>lightning protection and grounding;</li>
            <li>distribution cabinets and switchgear;</li>
            <li>site working conditions;</li>
            <li>project documentation and technical standards.</li>
          </ul>
          <p className="mb-6">That is why two halls of the exact same floor area can have completely different electrical installation costs.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Floor Area Is Not the Only Criterion</h2>
          <p className="mb-6">Square footage is a useful starting point, but it is never enough on its own for an accurate quote. A 1,000 m² office space has vastly different requirements from a 1,000 m² manufacturing hall with heavy machinery and high-capacity distribution systems.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Materials Are a Major Part of the Quote</h2>
          <p className="mb-6">Material quality and specifications directly impact total project cost — covering cables, distribution panels, protective devices, switches and sockets, light fixtures, and low-voltage equipment. A transparent quote should always clearly state what is included.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Labor &amp; Materials</h2>
          <p className="mb-6">Total electrical cost usually combines both labor and materials. Depending on the agreement, the contractor can handle full material procurement or coordinate supply with the investor. Clear scope definition upfront prevents misunderstandings.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Project Documentation Simplifies Quoting</h2>
          <p className="mb-6">For larger commercial and industrial projects, project documentation and a bill of quantities (BoQ) provide the most accurate foundation for pricing. For smaller jobs, a clear description and on-site inspection are sufficient.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Why Two Quotes Can Differ</h2>
          <p className="mb-6">A lower or higher price does not automatically mean a better or worse offer. Always compare what is actually included:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>which materials and brands are quoted;</li>
            <li>exact scope of work;</li>
            <li>whether both labor and materials are included;</li>
            <li>whether low-voltage systems are included;</li>
            <li>whether lighting fixtures are included;</li>
            <li>whether lightning protection and grounding are included;</li>
            <li>whether testing and commissioning are included.</li>
          </ul>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Cheapest Quote Is Not Always the Best Value</h2>
          <p className="mb-6">Electrical installations stay in a building for decades. Material quality, workmanship, contractor expertise, and reliable after-sales support matter far more than a minor initial price difference.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">How BHM Energy Prepares a Quote</h2>
            <p className="mb-6 relative z-10">BHM Energy first evaluates the facility type, scope of work, and technical requirements.</p>
            <p className="mb-6 relative z-10">For larger projects, we analyze available project documentation and bills of quantities to deliver an accurate, transparent quote.</p>
            <p className="mb-6 relative z-10">For smaller projects, we prepare an estimate based on your description and an on-site visit.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Would you like a tailored quote for your property?</p>
            <p className="mb-6 relative z-10">Send us your project design, bill of quantities, or basic details, and we will get in touch promptly.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Request a Quote</Link>
            </div>
          </div>
        </>
      }
    />
  );
}
