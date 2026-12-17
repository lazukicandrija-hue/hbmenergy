'use client';

import React from 'react';
import Link from 'next/link';
import BlogArticleLayout from '@/components/ui/BlogArticleLayout';

export default function BlogPost() {
  return (
    <BlogArticleLayout
      image="/images/image_industrial_power.jpg"
      titleSr="Elektroinstalacije u novogradnji: šta investitor treba da planira na vreme"
      titleEn="Electrical Installations in New Construction: What Investors Should Plan Ahead"
      readTimeSr="4 min čitanja"
      readTimeEn="4 min read"
      contentSr={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Elektroinstalacije su jedan od ključnih sistema svakog objekta, iako se njihov značaj često primeti tek kada nastane problem. Kod novogradnje, kvalitetno planiranje elektroinstalacija od samog početka omogućava veću sigurnost, funkcionalnost i jednostavnije održavanje objekta u budućnosti.
          </p>
          <p className="mb-6">Za investitora, elektroinstalacije nisu samo pitanje postavljanja kablova i utičnica. One obuhvataju čitav sistem koji treba da bude usklađen sa projektom, namenom objekta i potrebama njegovih budućih korisnika.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Sve počinje dobrim planiranjem</h2>
          <p className="mb-6">Pre početka izvođenja radova potrebno je jasno definisati šta objekat treba da podrži, od osnovnog napajanja i rasvete do sistema slabe struje, gromobranske zaštite, uzemljenja i drugih instalacija.</p>
          <p className="mb-6">Kod stambenih i stambeno-poslovnih objekata posebno je važno unapred predvideti dovoljan broj priključnih mesta, odgovarajuće razvodne ormare, instalacije za rasvetu i uređaje, kao i sisteme koji se mogu naknadno proširivati.</p>
          <p className="mb-6"><strong className="text-white">Dobra priprema smanjuje mogućnost naknadnih izmena, dodatnih radova i nepotrebnih troškova tokom izgradnje.</strong></p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Elektroinstalacije treba uskladiti sa projektom</h2>
          <p className="mb-6">Elektroinstalacije moraju biti usklađene sa projektom objekta i drugim instalacijama koje se izvode na objektu.</p>
          <p className="mb-6">Koordinacija između elektroinstalacija, građevinskih radova, vodovoda, grejanja, ventilacije i drugih sistema posebno je važna kod većih projekata. Pravovremeno usklađivanje omogućava da se radovi izvode po planu i smanjuje mogućnost naknadnog pomeranja ili prepravki.</p>
          <p className="mb-6">Zato je važno da izvođač elektroinstalacija bude uključen dovoljno rano u proces realizacije projekta.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Šta sve treba predvideti?</h2>
          <p className="mb-6">Kompletan elektro deo novog objekta može obuhvatiti različite sisteme, u zavisnosti od njegove namene i tehničkih zahteva. Najčešće se planiraju:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>elektroenergetske instalacije i napajanje;</li>
            <li>razvodni ormari i pripadajuće instalacije;</li>
            <li>instalacije utičnica i priključaka;</li>
            <li>unutrašnja i spoljašnja rasveta;</li>
            <li>sistemi slabe struje;</li>
            <li>video nadzor i kontrola pristupa, kada su predviđeni;</li>
            <li>interfonski i komunikacioni sistemi;</li>
            <li>gromobranska zaštita;</li>
            <li>uzemljenje i izjednačavanje potencijala;</li>
            <li>instalacije za uređaje i opremu prema nameni objekta.</li>
          </ul>
          <p className="mb-6">Kod savremenih objekata sve je važnije razmišljati i o budućim potrebama. Odgovarajuća priprema instalacija može omogućiti jednostavnije uvođenje dodatne opreme i sistema u budućnosti.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Predmer i specifikacija materijala</h2>
          <p className="mb-6">Za investitora je važno da pre početka radova bude jasno definisan obim posla.</p>
          <p className="mb-6">Projektna dokumentacija, predmer i tehnička specifikacija omogućavaju preciznije sagledavanje potrebnih radova i materijala, a samim tim i realnije formiranje ponude. Dobro definisan predmer takođe olakšava praćenje realizacije radova i kontrolu utrošenog materijala.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Kvalitet izvođenja je jednako važan kao i kvalitet materijala</h2>
          <p className="mb-6">Odabir odgovarajućeg materijala jeste važan, ali sam materijal ne garantuje kvalitetnu instalaciju.</p>
          <p className="mb-6">Na konačan kvalitet utiču način izvođenja, pravilno povezivanje, organizacija instalacija, poštovanje projektne dokumentacije i kontrola izvedenih radova. Zbog toga je važno angažovati izvođača koji može da preuzme odgovornost za celinu elektro radova, a ne samo za pojedinačne faze.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Zašto je važna dobra koordinacija sa drugim izvođačima?</h2>
          <p className="mb-6">Na gradilištu se istovremeno odvija veliki broj različitih radova. Elektroinstalacije moraju biti usklađene sa građevinskim radovima i ostalim instalacijama. Dobra koordinacija omogućava da se:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>radovi izvode prema predviđenoj dinamici;</li>
            <li>izbegnu nepotrebne prepravke;</li>
            <li>pravovremeno definišu pozicije instalacija;</li>
            <li>smanji mogućnost oštećenja već izvedenih instalacija;</li>
            <li>lakše kontroliše kvalitet izvedenih radova.</li>
          </ul>
          <p className="mb-6">Kod većih objekata upravo organizacija i komunikacija između učesnika na projektu mogu imati veliki uticaj na završetak radova u planiranom roku.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Kontrola i završetak radova</h2>
          <p className="mb-6">Nakon izvođenja instalacija, potrebno je izvršiti odgovarajuće provere i ispitivanja u skladu sa vrstom sistema i zahtevima projekta. Cilj nije samo da instalacija bude izvedena, već da bude funkcionalna, bezbedna i spremna za korišćenje. Dokumentacija o izvedenim radovima i izvršenim proverama predstavlja važan deo završne faze projekta.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Kada je najbolje uključiti elektroizvođača?</h2>
          <p className="mb-6"><strong className="text-white">Što ranije.</strong></p>
          <p className="mb-6">Uključivanje izvođača u odgovarajućoj fazi projekta omogućava bolje sagledavanje obima radova, pravovremenu pripremu materijala, organizaciju radne snage i koordinaciju sa drugim izvođačima. Za investitora to znači manje nepredviđenih situacija i bolju kontrolu nad realizacijom elektro dela projekta.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy, partner za elektroinstalacije</h2>
            <p className="mb-4 relative z-10">BHM Energy pruža usluge projektovanja i izvođenja elektroinstalacija za stambene, poslovne i industrijske objekte. Naš pristup zasniva se na kvalitetnoj pripremi, preciznom izvođenju i usklađenosti radova sa potrebama i tehničkim zahtevima objekta.</p>
            <p className="mb-6 relative z-10">Od projektovanja i pripreme, preko izvođenja elektroinstalacija, slabe struje, rasvete, gromobranske zaštite i uzemljenja, do servisa i održavanja, cilj je da svaki deo sistema bude pouzdan i funkcionalan.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Gradite novi objekat? Razgovarajmo o elektro delu vašeg projekta.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Zatražite ponudu</Link>
            </div>
          </div>
        </>
      }
      contentEn={
        <>
          <p className="text-xl text-gray-200 font-medium mb-10 leading-relaxed">
            Electrical installations are one of the most vital systems in any building, even though their importance is often only noticed when a problem occurs. In new construction, proper electrical planning from day one ensures greater safety, functionality, and easier maintenance in the future.
          </p>
          <p className="mb-6">For an investor, electrical installations are not merely about laying cables and sockets. They encompass an entire system that must align with the architectural design, facility purpose, and the needs of future occupants.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Everything Starts with Good Planning</h2>
          <p className="mb-6">Before execution begins, it is essential to clearly define what the building needs to support — from main power supply and lighting to low-voltage systems, lightning protection, grounding, and other installations.</p>
          <p className="mb-6">In residential and mixed-use buildings, it is especially important to plan ahead for sufficient connection points, appropriate distribution cabinets, lighting and appliance circuits, as well as systems that can be expanded later.</p>
          <p className="mb-6"><strong className="text-white">Thorough preparation reduces the risk of late modifications, rework, and unnecessary costs during construction.</strong></p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Aligning Installations with the Project Design</h2>
          <p className="mb-6">Electrical installations must be coordinated with the overall building design and all other trades on site.</p>
          <p className="mb-6">Coordination between electrical works, structural works, plumbing, heating, ventilation, and other systems is critical on larger developments. Timely alignment ensures works proceed on schedule and minimizes costly adjustments.</p>
          <p className="mb-6">That is why involving the electrical contractor early in the project lifecycle makes a decisive difference.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">What Should Be Included?</h2>
          <p className="mb-6">The complete electrical scope of a new building can include various systems depending on its purpose and technical specifications. Most commonly, this covers:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>power installations and main supply;</li>
            <li>distribution cabinets and associated wiring;</li>
            <li>sockets and power outlets;</li>
            <li>interior and exterior lighting;</li>
            <li>low-voltage systems;</li>
            <li>video surveillance and access control, where planned;</li>
            <li>intercom and communication networks;</li>
            <li>lightning protection;</li>
            <li>grounding and equipotential bonding;</li>
            <li>power connections for specialized equipment.</li>
          </ul>
          <p className="mb-6">In modern buildings, thinking ahead about future needs is increasingly important. Proper infrastructure preparation allows easy integration of additional equipment and smart systems down the road.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Bill of Quantities &amp; Material Specifications</h2>
          <p className="mb-6">For investors, clearly defining the scope of work before construction starts is essential.</p>
          <p className="mb-6">Project documentation, bills of quantities, and technical specifications allow an accurate assessment of labor and materials, resulting in realistic quotes and easier progress tracking.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Execution Quality Matters as Much as Materials</h2>
          <p className="mb-6">Choosing quality materials is important, but materials alone do not guarantee a reliable installation.</p>
          <p className="mb-6">Final quality depends on workmanship, proper connections, neat cable management, adherence to project documentation, and thorough testing. That is why it pays to hire a contractor capable of taking full responsibility for the entire electrical scope.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Why Coordination with Other Contractors Matters</h2>
          <p className="mb-6">Many trades work simultaneously on a construction site. Electrical installations must be harmonized with civil works and MEP systems. Good coordination ensures:</p>
          <ul className="list-disc pl-8 mb-6 space-y-2">
            <li>works stay on schedule;</li>
            <li>unnecessary rework is avoided;</li>
            <li>installation positions are defined on time;</li>
            <li>damage to already completed installations is minimized;</li>
            <li>quality control is easier and more transparent.</li>
          </ul>
          <p className="mb-6">On larger projects, organization and communication among teams directly determine whether deadlines are met.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Testing &amp; Project Handover</h2>
          <p className="mb-6">Upon completion, proper inspections and electrical testing must be performed according to system type and project requirements. The goal is not just to install wiring, but to deliver a functional, safe, ready-to-use system backed by complete as-built documentation.</p>

          <h2 className="text-3xl font-bold text-white mt-12 mb-6">When Is the Best Time to Involve an Electrical Contractor?</h2>
          <p className="mb-6"><strong className="text-white">As early as possible.</strong></p>
          <p className="mb-6">Early involvement enables better scope evaluation, timely material procurement, workforce planning, and seamless coordination with other contractors — giving investors full control and fewer surprises.</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-16 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bhm-orange/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-4 mt-0 relative z-10">BHM Energy — Your Electrical Partner</h2>
            <p className="mb-4 relative z-10">BHM Energy provides electrical design and execution for residential, commercial, and industrial buildings. Our approach is built on thorough preparation, precise execution, and strict alignment with technical requirements.</p>
            <p className="mb-6 relative z-10">From design and preparation through power installations, low-voltage systems, lighting, lightning protection, and maintenance, our goal is a reliable and functional system in every detail.</p>
            <p className="font-semibold text-white mb-8 relative z-10">Building a new property? Let&apos;s discuss the electrical scope of your project.</p>
            <div className="relative z-10">
              <Link href="/#contact" className="btn-electric inline-block px-8 py-3">Request a Quote</Link>
            </div>
          </div>
        </>
      }
    />
  );
}
