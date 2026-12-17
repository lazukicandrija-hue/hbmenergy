'use client';

import React from 'react';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { useLanguage } from '@/context/LanguageContext';

export default function PolitikaPrivatnosti() {
  const { lang } = useLanguage();

  return (
    <main className="relative min-h-screen bg-bhm-dark text-gray-300">
      <Header />

      <div className="pt-32 pb-24 px-4 container mx-auto max-w-4xl">
        {lang === 'en' ? (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Privacy Policy</h1>
            <div className="space-y-6 text-sm md:text-base leading-relaxed">
              <p>
                This Privacy Policy explains how <strong>COAL PROMET DOO, Branch BHM Energy</strong> (hereinafter &quot;we&quot;, &quot;our&quot;, or &quot;the company&quot;) collects, uses, maintains, and discloses information collected from users (hereinafter &quot;User&quot;) of the website bhmenergy.rs.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Data Controller Information</h2>
              <p>
                The data controller is:<br />
                <strong>COAL PROMET DOO PREDUZEĆE ZA TRGOVINU I USLUGE, NOVI SAD, BRANCH BHM Energy</strong><br />
                Address: Rumenački put 38, Novi Sad, Serbia<br />
                Tax ID (PIB): 104234254<br />
                Registration Number (MB): 20120754<br />
                Email: office@bhmenergy.rs
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Collection of Personal Data</h2>
              <p>
                We may collect personal identification information from Users in a variety of ways, including, but not limited to, when Users visit our website, fill out a form (e.g., contact form), and in connection with other activities, services, features, or resources we make available on our site.
              </p>
              <p>
                Users may be asked for, as appropriate, their full name, email address, and phone number. Users may also visit our site anonymously. We will collect personal identification information from Users only if they voluntarily submit such information to us.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. How We Use Collected Information</h2>
              <p>BHM Energy may collect and use Users&apos; personal information for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>To improve customer service:</strong> Information you provide helps us respond to your customer service requests and support needs more efficiently.</li>
                <li><strong>To send periodic emails:</strong> We may use the email address to respond to inquiries, questions, and/or other requests from Users.</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">4. How We Protect Your Information</h2>
              <p>
                We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information and data stored on our site.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">5. Sharing Your Personal Information</h2>
              <p>
                We do not sell, trade, or rent Users&apos; personal identification information to third parties.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">6. Your Rights</h2>
              <p>
                In accordance with the applicable Personal Data Protection Law, you have the right to access your data, request correction or deletion (&quot;right to be forgotten&quot;), restrict processing, and object to processing. To exercise these rights, please contact us at <strong>office@bhmenergy.rs</strong>.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">7. Changes to This Privacy Policy</h2>
              <p>
                BHM Energy has the discretion to update this privacy policy at any time. When we do, we will revise the updated date at the bottom of this page. We encourage Users to frequently check this page for any changes.
              </p>

              <p className="mt-12 text-sm text-gray-500">Last updated: August 2026.</p>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Politika Privatnosti</h1>
            <div className="space-y-6 text-sm md:text-base leading-relaxed">
              <p>
                Ova Politika privatnosti objašnjava kako <strong>COAL PROMET DOO, Ogranak BHM Energy</strong> (u daljem tekstu &quot;mi&quot;, &quot;naš&quot;, ili &quot;kompanija&quot;) prikuplja, koristi, održava i otkriva informacije prikupljene od korisnika (u daljem tekstu &quot;Korisnik&quot;) veb-sajta bhmenergy.rs.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Podaci o rukovaocu</h2>
              <p>
                Rukovalac podacima je:<br />
                <strong>COAL PROMET DOO PREDUZEĆE ZA TRGOVINU I USLUGE, NOVI SAD, OGRANAK BHM Energy</strong><br />
                Adresa: Rumenački put 38, Novi Sad, Srbija<br />
                PIB: 104234254<br />
                Matični broj: 20120754<br />
                Email adresa: office@bhmenergy.rs
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Prikupljanje ličnih podataka</h2>
              <p>
                Mi možemo prikupljati lične identifikacione podatke od Korisnika na različite načine, uključujući, ali ne ograničavajući se na to kada Korisnici posete naš veb-sajt, popune formu (npr. kontakt formu) i u vezi sa drugim aktivnostima, uslugama, funkcijama ili resursima koje stavljamo na raspolaganje na našem sajtu.
              </p>
              <p>
                Od Korisnika se prema potrebi mogu tražiti ime, prezime, e-mail adresa i broj telefona. Korisnici mogu posetiti naš sajt i anonimno. Mi ćemo prikupljati lične informacije od Korisnika samo ako nam oni dobrovoljno dostave te informacije.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. Kako koristimo prikupljene podatke</h2>
              <p>BHM Energy može prikupljati i koristiti lične podatke Korisnika za sledeće svrhe:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Da bismo poboljšali korisničku uslugu:</strong> Informacije koje nam pružite pomažu nam da efikasnije odgovorimo na vaše zahteve za korisničkom uslugom i potrebama za podrškom.</li>
                <li><strong>Za slanje povremenih e-mailova:</strong> Možemo koristiti e-mail adresu da odgovorimo na upite, pitanja i/ili druge zahteve Korisnika.</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">4. Zaštita vaših podataka</h2>
              <p>
                Usvajamo odgovarajuće prakse prikupljanja, skladištenja i obrade podataka, kao i bezbednosne mere radi zaštite od neovlašćenog pristupa, izmene, otkrivanja ili uništavanja vaših ličnih informacija i podataka koji se čuvaju na našem sajtu.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">5. Deljenje vaših ličnih podataka</h2>
              <p>
                Mi ne prodajemo, ne trgujemo i ne iznajmljujemo lične identifikacione podatke Korisnika trećim licima.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">6. Vaša prava</h2>
              <p>
                U skladu sa važećim Zakonom o zaštiti podataka o ličnosti (ZZPL), imate pravo na uvid u svoje podatke, pravo na ispravku, brisanje (&quot;pravo na zaborav&quot;), ograničenje obrade, kao i pravo na prigovor. Da biste ostvarili ova prava, možete nas kontaktirati na <strong>office@bhmenergy.rs</strong>.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">7. Promene ove politike privatnosti</h2>
              <p>
                BHM Energy ima diskreciono pravo da ažurira ovu politiku privatnosti u bilo kom trenutku. Kada to učinimo, revidiraćemo ažurirani datum na dnu ove stranice. Preporučujemo Korisnicima da često proveravaju ovu stranicu radi bilo kakvih promena.
              </p>

              <p className="mt-12 text-sm text-gray-500">Poslednji put ažurirano: Avgust 2026.</p>
            </div>
          </>
        )}
      </div>

      <Footer />
    </main>
  );
}
