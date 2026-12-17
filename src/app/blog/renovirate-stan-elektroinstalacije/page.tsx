'use client';

import React from 'react';
import Link from 'next/link';
import BlogArticleLayout from '@/components/ui/BlogArticleLayout';

export default function BlogPost() {
  return (
    <BlogArticleLayout
      image="/images/blog_renovation.jpg"
      titleSr="Renovirate stan? Ovo treba da znate o elektroinstalacijama"
      titleEn="Renovating an Apartment? Here Is What You Should Know About Electrical Installations"
      readTimeSr="4 min čitanja"
      readTimeEn="4 min read"
      contentSr={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Renoviranje stana je prilika da prostor prilagodite svojim potrebama, ali i pravi trenutak da proverite da li postojeće elektroinstalacije mogu da odgovore načinu na koji ćete prostor koristiti.
          </p>
          <p className="mb-6">Elektroinstalacije se nakon završetka renoviranja uglavnom ne vide, zbog čega se njihovom planiranju često posvećuje manje pažnje nego podovima, zidovima, kuhinji ili rasveti. Ipak, upravo instalacije predstavljaju osnovu za funkcionisanje svih uređaja i sistema u stanu.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Kada je potrebno razmišljati o zameni instalacija?</h2>
          <p className="mb-6">Ako je stan stariji i instalacije nisu dugo menjane, renoviranje je pravi trenutak za procenu njihovog stanja.</p>
          <p className="mb-6">Posebnu pažnju treba obratiti na starije instalacije, nedovoljan broj utičnica i priključaka, često opterećenje pojedinih strujnih krugova i planiranje novih uređaja koji ranije nisu bili predviđeni.</p>
          <p className="mb-6">Nije svaki stari stan potrebno kompletno „razbiti“ i uraditi sve iz početka, ali odluku o obimu radova treba doneti nakon procene postojećeg stanja.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Planirajte utičnice pre početka radova</h2>
          <p className="mb-6">Jedna od najčešćih grešaka je planiranje utičnica tek kada su zidovi već završeni. Pre početka radova treba razmisliti gde će se nalaziti nameštaj, televizor, kuhinjski uređaji, klima uređaj, radni sto i ostali potrošači.</p>
          <p className="mb-6"><strong className="text-white">Dobro planirane pozicije znače manje produžnih kablova i praktičniji prostor.</strong></p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Kuhinja zahteva posebno planiranje</h2>
          <p className="mb-6">Kuhinja je jedan od prostora sa najvećim brojem električnih uređaja. Frižider, rerna, ploča za kuvanje, aspirator, mašina za sudove, mikrotalasna pećnica i mali kućni aparati zahtevaju odgovarajuće priključke i pravilno raspoređene strujne krugove.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Ne zaboravite internet, TV i druge sisteme</h2>
          <p className="mb-6">Savremeni stanovi imaju mnogo više od klasičnih utičnica i rasvete. Prilikom renoviranja treba razmišljati i o internet i komunikacionim instalacijama, TV priključcima, interfonskom sistemu, video nadzoru ili alarmu.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Rasvetu planirajte zajedno sa enterijerom</h2>
          <p className="mb-6">Pozicije prekidača, izvoda i rasvetnih tela treba uskladiti sa rasporedom nameštaja i načinom korišćenja prostorije.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Šta treba definisati pre početka radova?</h2>
          <p className="mb-6">Pre nego što elektroinstalacioni radovi počnu, korisno je imati jasno definisane:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>raspored prostorija i nameštaja;</li>
            <li>pozicije utičnica i prekidača;</li>
            <li>rasvetna tela;</li>
            <li>kuhinjske uređaje;</li>
            <li>klima uređaje;</li>
            <li>TV i internet priključke;</li>
            <li>sisteme slabe struje;</li>
            <li>druge uređaje koji zahtevaju napajanje.</li>
          </ul>
          <p className="mb-6">Što se više detalja definiše unapred, manje je potrebe za naknadnim izmenama.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Renoviranje je pravo vreme za razmišljanje unapred</h2>
          <p className="mb-6">Dobra elektroinstalacija ne treba samo da odgovori na današnje potrebe — razmislite i o tome kako ćete prostor koristiti za nekoliko godina.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy</h2>
            <p className="mb-6 relative z-10">BHM Energy izvodi elektroinstalacione radove u stambenim, poslovnim i industrijskim objektima, uključujući adaptacije, rekonstrukcije i nove instalacije.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Ako renovirate stan ili kuću i želite da postojeće instalacije prilagodite novom prostoru i potrebama, obratite nam se za procenu i ponudu.</p>
            <p className="text-lg font-bold text-bhm-orange mb-6 relative z-10">Planirate renoviranje? Počnite od instalacija.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Zatražite ponudu</Link>
            </div>
          </div>
        </>
      }
      contentEn={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Renovating an apartment is a great opportunity to adapt your space to your lifestyle — and the ideal moment to check whether your existing electrical wiring can safely support it.
          </p>
          <p className="mb-6">Because electrical installations remain hidden inside the walls once a renovation is finished, they often receive less attention than flooring, kitchens, or fixtures. Yet wiring is the foundation powering every appliance and system in your home.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">When Should You Consider Replacing Wiring?</h2>
          <p className="mb-6">If the apartment is older and the wiring has not been updated in decades, renovation is the right time to assess its condition.</p>
          <p className="mb-6">Pay special attention to aging cables, too few outlets, frequently overloaded circuits, and new high-power appliances that were never part of the original layout.</p>
          <p className="mb-6">Not every older apartment requires a full rewiring, but the exact scope should always be decided after a professional inspection.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Plan Outlets Before Construction Starts</h2>
          <p className="mb-6">One of the most common mistakes is planning sockets after walls are already finished. Before work begins, map out where your furniture, TV, kitchen appliances, air conditioning, and home office desk will go.</p>
          <p className="mb-6"><strong className="text-white">Well-planned outlet positions mean fewer extension cords and a cleaner, more practical home.</strong></p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">The Kitchen Needs Dedicated Planning</h2>
          <p className="mb-6">The kitchen holds the highest concentration of electrical appliances — refrigerator, oven, cooktop, range hood, dishwasher, microwave, and countertop appliances — each requiring proper circuits and safe load distribution.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Don&apos;t Forget Internet, TV &amp; Smart Systems</h2>
          <p className="mb-6">Modern apartments rely on more than standard sockets and lights. Plan ahead for Ethernet cabling, TV connections, intercoms, security cameras, or smart-home preparation.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Plan Lighting Together with Interior Design</h2>
          <p className="mb-6">Switch locations, ceiling outlets, and lighting fixtures should be coordinated with your furniture layout and how each room is used.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">What to Define Before Work Begins</h2>
          <p className="mb-6">Before electrical works start, it helps to clearly define:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>room and furniture layout;</li>
            <li>socket and switch positions;</li>
            <li>lighting fixtures;</li>
            <li>kitchen appliances;</li>
            <li>air conditioning units;</li>
            <li>TV and internet points;</li>
            <li>low-voltage systems;</li>
            <li>any other powered devices.</li>
          </ul>
          <p className="mb-6">The more details are decided upfront, the smoother and more cost-effective the renovation will be.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Think Ahead for Future Needs</h2>
          <p className="mb-6">Great electrical wiring shouldn&apos;t only satisfy today&apos;s needs — consider how you might use your home in the years to come so future upgrades stay effortless.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy</h2>
            <p className="mb-6 relative z-10">BHM Energy performs electrical installations for residential, commercial, and industrial properties, including renovations, upgrades, and new builds.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Renovating an apartment or house and want your installations tailored to your new layout? Reach out for an inspection and quote.</p>
            <p className="text-lg font-bold text-bhm-orange mb-6 relative z-10">Planning a renovation? Start with the installations.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Request a Quote</Link>
            </div>
          </div>
        </>
      }
    />
  );
}
