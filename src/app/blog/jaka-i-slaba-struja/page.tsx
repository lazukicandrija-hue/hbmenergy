'use client';

import React from 'react';
import Link from 'next/link';
import BlogArticleLayout from '@/components/ui/BlogArticleLayout';

export default function BlogPost() {
  return (
    <BlogArticleLayout
      image="/images/portfolio_2.jpg"
      titleSr="Jaka i slaba struja, koja je razlika?"
      titleEn="High-Voltage vs. Low-Voltage Systems: What Is the Difference?"
      readTimeSr="3 min čitanja"
      readTimeEn="3 min read"
      contentSr={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Kada se govori o elektroinstalacijama, često se koriste izrazi <strong className="text-white">jaka struja</strong> i <strong className="text-white">slaba struja</strong>.
          </p>
          <p className="mb-6">Iako oba sistema predstavljaju deo elektro infrastrukture objekta, njihova namena i funkcija nisu iste.</p>
          <p className="mb-6">
            Jednostavno rečeno, instalacije jake struje prvenstveno služe za <strong className="text-white">napajanje električnom energijom</strong>, dok sistemi slabe struje služe za <strong className="text-white">komunikaciju, prenos podataka, bezbednost, kontrolu i upravljanje</strong>.
          </p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Šta obuhvata jaka struja?</h2>
          <p className="mb-6">Jaka struja obuhvata elektroinstalacije koje služe za napajanje objekta i električnih uređaja.</p>
          <p className="mb-6">U zavisnosti od objekta, tu spadaju:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>napajanje objekta;</li>
            <li>razvod električne energije;</li>
            <li>razvodni ormari;</li>
            <li>utičnice i priključci;</li>
            <li>instalacije rasvete;</li>
            <li>napajanje uređaja i opreme;</li>
            <li>određeni sistemi zaštite i upravljanja.</li>
          </ul>
          <p className="mb-6">Kod poslovnih i industrijskih objekata ovi sistemi mogu biti znatno složeniji zbog većih potreba za električnom energijom i većeg broja potrošača.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Šta je slaba struja?</h2>
          <p className="mb-6">Sistemi slabe struje ne služe prvenstveno za napajanje uređaja, već za prenos informacija, komunikaciju, bezbednost i kontrolu.</p>
          <p className="mb-6">U zavisnosti od objekta, mogu obuhvatati:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>video nadzor;</li>
            <li>kontrolu pristupa;</li>
            <li>interfonske sisteme;</li>
            <li>računarske i komunikacione mreže;</li>
            <li>telefonske instalacije;</li>
            <li>TV sisteme;</li>
            <li>alarmne sisteme;</li>
            <li>druge komunikacione i sigurnosne sisteme.</li>
          </ul>
          <p className="mb-6">Konkretan obim zavisi od namene objekta i zahteva projekta.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Zašto su oba sistema važna?</h2>
          <p className="mb-6">Savremeni objekat ne može se posmatrati samo kroz napajanje električnom energijom.</p>
          <p className="mb-6">Poslovna zgrada, kancelarija, hala ili industrijski objekat često zahteva kombinaciju različitih sistema kako bi mogao bezbedno i efikasno da funkcioniše.</p>
          <p className="mb-6">Na primer, poslovni objekat može imati elektroinstalacije za napajanje i rasvetu, ali istovremeno i računarsku mrežu, video nadzor, kontrolu pristupa i druge sisteme.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Da li se jaka i slaba struja izvode zajedno?</h2>
          <p className="mb-6">Mogu biti deo istog projekta i realizacije, ali se njihovo izvođenje i organizacija moraju pravilno planirati.</p>
          <p className="mb-6">Posebno je važno voditi računa o trasama, pozicijama opreme i međusobnoj koordinaciji različitih instalacija.</p>
          <p className="mb-6">Kod većih objekata kvalitetna koordinacija od početka može značajno olakšati izvođenje i kasnije održavanje sistema.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Jaka i slaba struja u poslovnim objektima</h2>
          <p className="mb-6">Kod hala i poslovnih prostora oba sistema mogu imati veoma važnu ulogu.</p>
          <p className="mb-6">Jaka struja obezbeđuje napajanje rasvete, opreme, mašina i drugih potrošača, dok slaba struja može obezbediti komunikaciju, nadzor i kontrolu objekta.</p>
          <p className="mb-6">Zbog toga je važno da se oba segmenta planiraju u skladu sa namenom objekta.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy</h2>
            <p className="mb-6 relative z-10">BHM Energy pruža usluge projektovanja i izvođenja elektroinstalacija, kao i realizaciju sistema slabe struje za stambene, poslovne i industrijske objekte.</p>
            <p className="mb-6 relative z-10">Naš cilj je da različiti sistemi budu pravilno planirani, izvedeni i međusobno usklađeni.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Planirate novi objekat ili rekonstrukciju postojećeg?</p>
            <p className="mb-6 relative z-10">Kontaktirajte BHM Energy i zajedno definišimo elektro rešenje koje odgovara vašim potrebama.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Zatražite ponudu</Link>
            </div>
          </div>
        </>
      }
      contentEn={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            When discussing electrical installations, the terms <strong className="text-white">power (high-voltage) installations</strong> and <strong className="text-white">low-voltage systems</strong> are frequently used.
          </p>
          <p className="mb-6">Although both systems are part of a building&apos;s electrical infrastructure, their purpose and function are different.</p>
          <p className="mb-6">
            Simply put, power installations primarily serve to <strong className="text-white">supply electrical energy</strong>, while low-voltage systems serve for <strong className="text-white">communication, data transmission, security, control, and management</strong>.
          </p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">What Do Power Installations Include?</h2>
          <p className="mb-6">Power installations cover the electrical wiring that supplies power to the building and electrical equipment.</p>
          <p className="mb-6">Depending on the facility, this includes:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>building power supply;</li>
            <li>electrical energy distribution;</li>
            <li>distribution cabinets and panels;</li>
            <li>sockets and power outlets;</li>
            <li>lighting installations;</li>
            <li>power supply for appliances and machinery;</li>
            <li>specific protection and control systems.</li>
          </ul>
          <p className="mb-6">In commercial and industrial facilities, these systems can be significantly more complex due to higher energy demands and a greater number of loads.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">What Are Low-Voltage Systems?</h2>
          <p className="mb-6">Low-voltage systems are not primarily intended for powering heavy equipment, but for transmitting information, communication, security, and control.</p>
          <p className="mb-6">Depending on the property, they may include:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>video surveillance (CCTV);</li>
            <li>access control systems;</li>
            <li>intercom systems;</li>
            <li>computer and communication networks;</li>
            <li>telephone installations;</li>
            <li>TV systems;</li>
            <li>alarm systems;</li>
            <li>other communication and security systems.</li>
          </ul>
          <p className="mb-6">The exact scope depends on the facility&apos;s purpose and project requirements.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Why Are Both Systems Important?</h2>
          <p className="mb-6">A modern building cannot be viewed solely through its electrical power supply.</p>
          <p className="mb-6">An office building, retail unit, hall, or industrial plant often requires a combination of different systems to operate safely and efficiently.</p>
          <p className="mb-6">For example, a commercial property may have electrical installations for power and lighting, while simultaneously requiring a computer network, video surveillance, access control, and other systems.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Are Both Systems Installed Together?</h2>
          <p className="mb-6">They can be part of the same project and execution, but their installation and organization must be properly planned.</p>
          <p className="mb-6">It is especially important to pay attention to cable routing, equipment placement, and coordination between different installations.</p>
          <p className="mb-6">For larger facilities, quality coordination from the start can significantly streamline execution and future system maintenance.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Power &amp; Low-Voltage in Commercial Facilities</h2>
          <p className="mb-6">In halls and commercial spaces, both systems play a vital role.</p>
          <p className="mb-6">Power installations supply lighting, equipment, machinery, and other consumers, while low-voltage systems provide communication, monitoring, and facility control.</p>
          <p className="mb-6">That is why both segments should be planned in line with the facility&apos;s intended use.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy</h2>
            <p className="mb-6 relative z-10">BHM Energy provides design and execution of electrical installations as well as low-voltage systems for residential, commercial, and industrial properties.</p>
            <p className="mb-6 relative z-10">Our goal is to ensure different systems are properly planned, installed, and seamlessly coordinated.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Planning a new facility or renovating an existing one?</p>
            <p className="mb-6 relative z-10">Contact BHM Energy and let&apos;s define the electrical solution that fits your needs.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Request a Quote</Link>
            </div>
          </div>
        </>
      }
    />
  );
}
