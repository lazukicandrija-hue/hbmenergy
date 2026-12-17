'use client';

import React from 'react';
import Link from 'next/link';
import BlogArticleLayout from '@/components/ui/BlogArticleLayout';

export default function BlogPost() {
  return (
    <BlogArticleLayout
      image="/images/blog_lighting_plan.jpg"
      titleSr="Kako pravilno planirati rasvetu u stanu ili poslovnom prostoru?"
      titleEn="How to Properly Plan Lighting in an Apartment or Commercial Space?"
      readTimeSr="4 min čitanja"
      readTimeEn="4 min read"
      contentSr={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Rasveta je jedan od elemenata prostora koji direktno utiče na njegovu funkcionalnost, atmosferu i način korišćenja.
          </p>
          <p className="mb-6">Dobra rasveta nije samo pitanje izbora lepog rasvetnog tela. Potrebno je unapred razmišljati o nameni prostora, pozicijama radnih površina, načinu korišćenja i potrebnom intenzitetu osvetljenja.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Počnite od namene prostora</h2>
          <p className="mb-6">Različiti prostori imaju različite potrebe.</p>
          <p className="mb-6">U kancelariji je potrebno obezbediti odgovarajuće osvetljenje za rad, dok prodajni prostor može zahtevati kombinaciju opšte i akcentne rasvete.</p>
          <p className="mb-6">U hali je važno uzeti u obzir visinu objekta, raspored radnih zona, mašina i opreme, dok se u stanu rasveta najčešće planira prema rasporedu prostorija i načinu korišćenja.</p>
          <p className="mb-6">Zato ne postoji jedno rešenje koje odgovara svim prostorima.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Tri osnovne uloge rasvete</h2>
          <p className="mb-6">Rasveta se može posmatrati kroz nekoliko različitih funkcija.</p>
          <p className="mb-6"><strong className="text-white">Opšta rasveta</strong> obezbeđuje osnovno osvetljenje prostora.</p>
          <p className="mb-6"><strong className="text-white">Radna rasveta</strong> usmerena je na određene površine na kojima se obavljaju aktivnosti, poput radnog stola ili kuhinjske radne površine.</p>
          <p className="mb-6"><strong className="text-white">Akcentna ili dekorativna rasveta</strong> koristi se za naglašavanje određenih elemenata prostora i stvaranje željene atmosfere.</p>
          <p className="mb-6">Kombinovanjem različitih vrsta rasvete prostor može postati funkcionalniji i prijatniji.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Rasveta u poslovnim prostorima</h2>
          <p className="mb-6">Kod kancelarija i drugih poslovnih prostora potrebno je posebno voditi računa o tome da osvetljenje odgovara vrsti posla koji se obavlja.</p>
          <p className="mb-6">Radne površine, komunikacioni prostori, sale za sastanke, prijemni deo i pomoćne prostorije mogu imati različite zahteve.</p>
          <p className="mb-6">Dobro planirana rasveta doprinosi funkcionalnosti prostora i omogućava zaposlenima da obavljaju posao u odgovarajućim uslovima.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Rasveta u halama i industrijskim objektima</h2>
          <p className="mb-6">Industrijski objekti predstavljaju poseban izazov zbog svojih dimenzija, visine i načina korišćenja.</p>
          <p className="mb-6">Prilikom planiranja potrebno je uzeti u obzir:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>visinu hale;</li>
            <li>raspored radnih površina;</li>
            <li>pozicije mašina i opreme;</li>
            <li>prirodno osvetljenje;</li>
            <li>specifičnosti radnog procesa;</li>
            <li>održavanje i pristup rasvetnim telima;</li>
            <li>energetske karakteristike sistema.</li>
          </ul>
          <p className="mb-6">Pravilno raspoređena rasveta može značajno uticati na funkcionalnost radnog prostora.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Planirajte pozicije pre završnih radova</h2>
          <p className="mb-6">Jedna od najčešćih grešaka jeste da se rasveta bira tek kada su završeni svi ostali radovi.</p>
          <p className="mb-6">Pozicije izvoda, prekidača i upravljanja rasvetom treba definisati dovoljno rano kako bi se instalacije pravilno pripremile.</p>
          <p className="mb-6">Kod poslovnih i industrijskih objekata ovo je posebno važno zbog velikog broja rasvetnih tela i složenosti sistema.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">LED rasveta</h2>
          <p className="mb-6">LED tehnologija danas predstavlja često rešenje za različite vrste objekata.</p>
          <p className="mb-6">Pored mogućnosti različitih oblika i dizajna, LED rasveta može ponuditi odgovarajuće rešenje za različite namene, uključujući kancelarije, prodajne prostore, hale i spoljašnje površine.</p>
          <p className="mb-6">Prilikom izbora nije dovoljno gledati samo snagu rasvetnog tela. Važno je uzeti u obzir karakteristike prostora i način na koji će se rasveta koristiti.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Rasveta kao deo kompletnog elektro sistema</h2>
          <p className="mb-6">Rasvetu treba posmatrati kao deo celokupnih elektroinstalacija.</p>
          <p className="mb-6">Njene pozicije, način upravljanja i napajanje treba uskladiti sa ostatkom instalacija i projektom objekta.</p>
          <p className="mb-6">Kod većih projekata kvalitetno projektovanje i koordinacija mogu smanjiti potrebu za naknadnim izmenama.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy</h2>
            <p className="mb-6 relative z-10">BHM Energy projektuje i izvodi sisteme rasvete za stambene, poslovne i industrijske objekte.</p>
            <p className="mb-6 relative z-10">Od osnovne funkcionalne rasvete do kompleksnijih rešenja za hale, kancelarije i poslovne prostore, pristupamo svakom projektu u skladu sa njegovom namenom i tehničkim zahtevima.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Planirate rasvetu za novi objekat ili rekonstrukciju postojećeg prostora?</p>
            <p className="mb-6 relative z-10">Obratite nam se i zajedno pronađimo rešenje koje odgovara vašem prostoru.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Zatražite ponudu</Link>
            </div>
          </div>
        </>
      }
      contentEn={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Lighting is one of the key elements of any space, directly shaping its functionality, atmosphere, and everyday usability.
          </p>
          <p className="mb-6">Good lighting is not just about picking an attractive fixture. It requires thinking ahead about the purpose of the space, work surface positions, usage patterns, and required illumination levels.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Start with the Purpose of the Space</h2>
          <p className="mb-6">Different spaces have different lighting needs.</p>
          <p className="mb-6">An office requires proper task lighting for productive work, while a retail space benefits from a blend of ambient and accent lighting.</p>
          <p className="mb-6">In an industrial hall, ceiling height and machine layout are decisive, whereas in an apartment lighting is planned around room layout and daily routines.</p>
          <p className="mb-6">That is why there is no single lighting solution that fits every space.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Three Core Layers of Lighting</h2>
          <p className="mb-6">Lighting serves three primary functions:</p>
          <p className="mb-6"><strong className="text-white">Ambient (general) lighting</strong> provides overall illumination across the room.</p>
          <p className="mb-6"><strong className="text-white">Task lighting</strong> focuses on specific work areas such as a desk or kitchen countertop.</p>
          <p className="mb-6"><strong className="text-white">Accent or decorative lighting</strong> highlights architectural features and creates the desired mood.</p>
          <p className="mb-6">Combining all three layers makes any space more functional and inviting.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Lighting in Commercial Spaces</h2>
          <p className="mb-6">In offices and commercial spaces, illumination must match the nature of the work performed. Workstations, corridors, meeting rooms, receptions, and utility rooms all have distinct requirements.</p>
          <p className="mb-6">Well-planned lighting improves comfort and helps employees work in optimal visual conditions.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Lighting in Halls &amp; Industrial Facilities</h2>
          <p className="mb-6">Industrial spaces present unique challenges due to their scale, ceiling height, and operational demands. Planning should account for:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>hall height;</li>
            <li>layout of working zones;</li>
            <li>positions of machinery and equipment;</li>
            <li>natural daylight;</li>
            <li>specific workflow requirements;</li>
            <li>maintenance access to fixtures;</li>
            <li>energy efficiency of the lighting system.</li>
          </ul>
          <p className="mb-6">Properly distributed lighting significantly enhances workplace safety and productivity.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Plan Positions Before Finishing Works</h2>
          <p className="mb-6">One of the most frequent mistakes is selecting lighting only after finishing works are complete. Outlet positions, switches, and lighting controls should be defined early so wiring is prepared cleanly.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">LED Lighting</h2>
          <p className="mb-6">LED technology is today&apos;s standard across residential, commercial, and industrial spaces. Beyond versatile design options, it offers high energy efficiency and long service life. When choosing fixtures, look beyond wattage alone — consider beam angle, color temperature, and room characteristics.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Lighting as Part of the Complete Electrical System</h2>
          <p className="mb-6">Lighting should always be integrated with the rest of the electrical installation — aligning power circuits, switches, and controls with the overall building design.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy</h2>
            <p className="mb-6 relative z-10">BHM Energy designs and installs lighting systems for residential, commercial, and industrial properties.</p>
            <p className="mb-6 relative z-10">From basic functional lighting to complex systems for halls, offices, and commercial spaces, we tailor every project to its purpose and technical requirements.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Planning lighting for a new building or renovating an existing space?</p>
            <p className="mb-6 relative z-10">Get in touch with us and let&apos;s find the ideal solution for your space.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Request a Quote</Link>
            </div>
          </div>
        </>
      }
    />
  );
}
