'use client';

import React from 'react';
import Link from 'next/link';
import BlogArticleLayout from '@/components/ui/BlogArticleLayout';

export default function BlogPost() {
  return (
    <BlogArticleLayout
      image="/images/blog_project_execution.jpg"
      titleSr="Od projekta do izvedenih radova: kako izgleda proces realizacije elektroinstalacija?"
      titleEn="From Design to Completed Works: How Does Electrical Installation Execution Work?"
      readTimeSr="5 min čitanja"
      readTimeEn="5 min read"
      contentSr={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Kvalitetno izvedene elektroinstalacije rezultat su dobrog planiranja, koordinacije i stručnog izvođenja.
          </p>
          <p className="mb-6">Bez obzira da li je u pitanju stambena zgrada, poslovni prostor, hala ili industrijski objekat, proces realizacije ne počinje prvim kablom koji se postavi na objektu. Pravi posao počinje mnogo ranije, analizom projekta, definisanjem obima radova i organizacijom izvođenja.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">1. Analiza projekta i potreba objekta</h2>
          <p className="mb-6">Prvi korak je razumevanje objekta. Potrebno je sagledati njegovu namenu, površinu, raspored prostorija, opremu koja će se koristiti i sve tehničke zahteve koji utiču na elektroinstalacije. Kod poslovnih i industrijskih objekata posebno je važno razumeti način rada budućeg korisnika objekta.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">2. Definisanje obima radova</h2>
          <p className="mb-6">Nakon analize definiše se šta je potrebno izvesti. To može obuhvatiti:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>elektroenergetske instalacije;</li>
            <li>razvodne ormare;</li>
            <li>utičnice i priključke;</li>
            <li>rasvetu;</li>
            <li>sisteme slabe struje;</li>
            <li>gromobransku zaštitu;</li>
            <li>uzemljenje;</li>
            <li>napajanje opreme;</li>
            <li>druge specifične sisteme.</li>
          </ul>
          <p className="mb-6">Jasno definisan obim radova predstavlja osnovu za pripremu ponude i organizaciju projekta.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">3. Predmer i ponuda</h2>
          <p className="mb-6">Kod većih projekata predmer i projektna dokumentacija omogućavaju preciznije sagledavanje količina i potrebnih radova. Na osnovu dostupne dokumentacije priprema se ponuda koja jasno definiše obim posla, materijal i uslove saradnje.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">4. Priprema i nabavka materijala</h2>
          <p className="mb-6">Nakon dogovora pristupa se pripremi izvođenja: organizuje se nabavka potrebnog materijala i opreme, planira radna snaga i definiše dinamika radova.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">5. Koordinacija sa drugim izvođačima</h2>
          <p className="mb-6">Elektroinstalacije se na gradilištu ne izvode izolovano. Potrebna je koordinacija sa građevinskim, mašinskim i drugim izvođačima kako bi se radovi odvijali pravilnim redosledom.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">6. Izvođenje elektroinstalacija</h2>
          <p className="mb-6">Nakon pripreme počinje izvođenje radova prema projektu i dogovorenom obimu — postavljanje instalacija, razvoda, kablova, razvodnih ormara, rasvete, sistema slabe struje i drugih elemenata.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">7. Povezivanje i šemiranje</h2>
          <p className="mb-6">Nakon postavljanja instalacija vrši se povezivanje predviđenih elemenata i sistema. Kod složenijih objekata posebno je važno pravilno označavanje, organizacija i šemiranje instalacija kako bi kasnije servis i održavanje bili jednostavniji.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">8. Provera i ispitivanje</h2>
          <p className="mb-6">Po završetku radova vrše se odgovarajuće provere i ispitivanja u skladu sa vrstom instalacija i zahtevima projekta, kako bi se utvrdilo da su sistemi bezbedni i funkcionalni.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">9. Završetak radova i dokumentacija</h2>
          <p className="mb-6">Završna faza obuhvata kontrolu izvedenih radova, otklanjanje eventualnih nedostataka i završnu dokumentaciju, u skladu sa vrstom projekta i ugovorenim obimom.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">10. Servis i održavanje</h2>
          <p className="mb-6">Elektroinstalacije su deo objekta tokom celog njegovog životnog veka. Redovno održavanje omogućava da se potencijalni problemi uoče na vreme, a eventualni kvarovi brže dijagnostikuju i otklone.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Zašto je važno imati pouzdanog izvođača?</h2>
          <p className="mb-6">Kada je elektro deo projekta poveren jednom stručnom timu koji može da sagleda ceo proces, komunikacija i koordinacija su jednostavnije, a rezultat je pouzdan i kvalitetno izveden elektro sistem.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy</h2>
            <p className="mb-6 relative z-10">BHM Energy pruža kompletna rešenja za elektroinstalacije u stambenim, poslovnim i industrijskim objektima.</p>
            <p className="mb-6 relative z-10">Naš pristup obuhvata projektovanje i pripremu, organizaciju izvođenja, elektroinstalacije, šemiranje objekata, sisteme slabe struje, rasvetu, gromobransku zaštitu i uzemljenje, kao i servis i održavanje.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Imate projekat ili planirate izgradnju, rekonstrukciju ili adaptaciju objekta?</p>
            <p className="mb-6 relative z-10">Pošaljite nam osnovne informacije ili projektnu dokumentaciju i kontaktirajte BHM Energy za razgovor o vašem projektu.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Zatražite ponudu</Link>
            </div>
          </div>
        </>
      }
      contentEn={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            High-quality electrical installations are the result of careful planning, strong coordination, and expert execution.
          </p>
          <p className="mb-6">Whether it is a residential building, commercial space, hall, or industrial facility, execution does not begin with the first cable pulled on site. The real work begins much earlier — with project analysis, scope definition, and structured organization.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">1. Project &amp; Facility Analysis</h2>
          <p className="mb-6">The first step is understanding the property — its purpose, size, layout, planned equipment, and all technical requirements affecting the electrical installation.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">2. Defining the Scope of Work</h2>
          <p className="mb-6">Following analysis, we clearly define everything to be delivered, which may include:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>power installations;</li>
            <li>distribution cabinets;</li>
            <li>sockets and power outlets;</li>
            <li>lighting systems;</li>
            <li>low-voltage systems;</li>
            <li>lightning protection;</li>
            <li>grounding;</li>
            <li>equipment power feeds;</li>
            <li>other specialized systems.</li>
          </ul>
          <p className="mb-6">A clearly defined scope forms the foundation for accurate quoting and smooth execution.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">3. Bill of Quantities &amp; Quote</h2>
          <p className="mb-6">For larger projects, project documentation and bills of quantities enable accurate estimation of materials and labor, ensuring both sides have complete clarity before work starts.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">4. Preparation &amp; Material Procurement</h2>
          <p className="mb-6">Once agreed, we organize material and equipment procurement, allocate skilled crews, and align the execution timeline to prevent on-site delays.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">5. Coordination with Other Trades</h2>
          <p className="mb-6">Electrical works never happen in isolation on a construction site. Close coordination with civil, mechanical, and other contractors ensures every trade progresses in the right sequence.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">6. Execution of Electrical Works</h2>
          <p className="mb-6">Works proceed strictly according to project design and agreed scope — covering conduits, cabling, distribution panels, lighting, low-voltage infrastructure, and equipment connections.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">7. Termination &amp; Panel Wiring</h2>
          <p className="mb-6">After installation, all elements and systems are terminated and wired. Neat labeling, structured schematics, and clean panel assembly make future servicing fast and straightforward.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">8. Inspection &amp; Testing</h2>
          <p className="mb-6">Upon completion, thorough inspections and electrical tests verify that every system is safe, compliant, and ready for operation.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">9. Handover &amp; Documentation</h2>
          <p className="mb-6">The final stage includes final quality checks, punch-list resolution, and delivery of as-built documentation to support long-term facility management.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">10. Service &amp; Maintenance</h2>
          <p className="mb-6">Electrical installations serve a building throughout its entire lifespan. Regular maintenance detects issues early and protects business continuity.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Why Choosing a Reliable Contractor Matters</h2>
          <p className="mb-6">Entrusting the entire electrical scope to one experienced team simplifies communication, strengthens coordination, and delivers a safe, dependable electrical system.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy</h2>
            <p className="mb-6 relative z-10">BHM Energy provides complete electrical installation solutions for residential, commercial, and industrial properties.</p>
            <p className="mb-6 relative z-10">Our approach covers design and preparation, execution management, power installations, panel wiring, low-voltage systems, lighting, lightning protection and grounding, plus ongoing service and maintenance.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Have a project in mind or planning a new build or renovation?</p>
            <p className="mb-6 relative z-10">Send us basic details or project documentation and contact BHM Energy to discuss your project.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Request a Quote</Link>
            </div>
          </div>
        </>
      }
    />
  );
}
