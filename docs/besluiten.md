# Besluiten

Vastgestelde uitgangspunten voor de bouw. Hier staat alleen wat besloten is; open punten staan in `PROJECT-TODOS.md`.

## Merk en layout

- **Geschreven letter:** Allura, alleen voor de quote van Jessie op de homepage.
- **Letters:** Bodoni Moda (gewicht 500–600) voor de grote koppen, Familjen Grotesk voor tekst, navigatie en knoppen. Koppen staan rechtop, zonder cursieve woorden. Prijzen, adressen en telefoonnummers blijven grotesk.
- **Kopregel:** sticky op alle pagina's, op ivoor, met het volledige logo. Op desktop het menu en de afspraakknop; op mobiel een afspraakknop en een menuknop.
- **Mobiel menu:** opent van onderaf als genummerde inhoudsopgave, met het native `<dialog>`-element. Op `/reserveren` vervalt de afspraakknop.
- **Knoppen:** één gouden pilknop in goudfolie (`.gold-button`), voor elke actie op de site; geen tekstlinks als actie. Tekstlinks blijven alleen in lopende tekst, de sprongen binnen een pagina en voor de maandkeuze in de kalender. Bij hover verschuift de glans, trekt een lichtstreep door de knop en vliegt de pijl eruit om terug te komen.
- **Footer:** donker (inkt), met kolommen voor merk, pagina's, contact en openingstijden, en onderaan "Website door The Online Evolution". Dezelfde opzet als de andere sites van The Online Evolution.
- **Logo:**
  - het origineel staat in `docs/bron/logo/novaluxe.svg` (getraceerd, ±440 KB); de site toont daarvan gerenderde PNG's uit `public/brand/`;
  - in de kopregel staat het volledige logo, minimaal 128 px breed, omdat de naam zichtbaar moet zijn; in het beheer staat het monogram;
  - het volledige logo staat ook bovenaan de footer;
  - favicon (`src/app/icon.png`) en app-icoon (`src/app/apple-icon.png`) zijn uit het monogram gemaakt.

- **Homepage (concept Salonkaart, `docs/concepten/salonkaart.html`):**
  - De eerdere concepten vonden we te AI-achtig: abstracte vormen als fotovervanging, dunne lijntjes en genummerde blokken.
  - Opening: de salonfoto (S04) direct onder de kopregel, schermvullend, met gecentreerde kop en gouden knop; de onderkant vervaagt in de pagina. De foto pant langzaam door de ruimte en licht trekt erover, met CSS-animaties: de foto wordt nooit vervormd. Op mobiel blijft hij liggend (3:2) met de tekst eronder.
  - Afgewezen voor de opening: een raam in de logocirkel, vloeibaar goud, een donkere avondversie, diepte-effecten en waaiende planten.
  - Opbouw: opening met de salonfoto (S04) → Jessie met portret → extensions en nagels met elk één foto → aandacht met een liggende salonfoto (S01) → werk → afspraak op brons. De prijzen staan alleen op Extensions en Nagels.
  - De achtergronden wisselen af (crème, ivoor, crème, ivoor, brons, donkere footer). Controleer dat als de volgorde verandert.
  - Kleuren: de huisstijl (ivoor, crème, brons, inkt). De variant in kastanje en goud is afgewezen.
- **Andere pagina's:** dezelfde vormtaal, via `src/components/page`:
  - opening in brons met de salonfoto (S01) als achtergrond, zonder knop of foto ernaast (`PageOpening` met `backdrop`); blokken in crème of ivoor (`PageSection`, `SplitSection`); geen losse feiten, sterretjes of grote cijfers naast de tekst (afgewezen); geen witte kaders rond tekst;
  - prijzen en openingstijden met puntlijntjes (`DottedRow`);
  - koppen semibold; geen genummerde secties, geen labels boven koppen en geen dunne lijnen;
  - net als de homepage: gecentreerd binnen 76rem, achtergronden om en om crème en ivoor, foto naast de tekst afwisselend rechts en links (`SplitSection`), en alle lopende tekst in één grootte (`text-lede`); alleen bijschriften en kleine labels zijn kleiner;
  - afsluiter als boog met een salonfoto in brons (`PhotoClosing`), op Extensions met S01;
  - Nagels: manicure, BIAB en acryl elk als eigen blok met foto, zonder tekeningen of feiten; nail art met één foto. Tarieven als vier gelijke lijsten met puntlijntjes, twee aan twee; naast de kopjes BIAB en acryl een gouden schakelaar voor nieuwe set of opvullen, altijd in dezelfde stand (`GoldSwitch`, ook voor de lengtes bij extensions). Over ons: de spiegelquote in Allura naast het portret (J04).
  - Contact: opening in brons (S04) zonder contactgegevens; daaronder adres, bellen, Instagram, Facebook en TikTok met icoontjes in gouden cirkels naast de entree (S03), zonder KvK (die staat in de footer); een contactformulier (berichten in de database, te lezen onder Beheer → Berichten; spamfilter met verborgen veld, tijdcontrole, linkfilter en limieten per apparaat en per dag); openingstijden met de kop erboven en links de staande salonfoto (S02), met daaronder een schermbrede kaart (zonder zoomknopjes; bronvermelding zelf rechtsonder) van OpenStreetMap (warm getint, gouden markering, tikken opent de route in Google Maps; geen Google-kaart vanwege cookies); het adres zelf linkt ook naar de route; formulier met naam, e-mailadres en bericht verplicht (gouden sterretje), telefoon optioneel; geen afsluiter in brons, de kaart sluit de pagina af.
  - Reserveren: opening in brons (S01); de wizard als crème kaart met lage boog en gouden lijntje op ivoor (`.booking-card`), een gouden voortgangsbalk per stap, keuzekaarten even hoog met gouden rand bij aanwijzen en kiezen, en de gekozen dag en tijd in goud.
  - De pagina Over ons heet "Over Jessie", ook in de URL (/over-jessie); /over-ons verwijst daar vast naar door.
  - Extensions: opening in brons met de salonfoto (S01) als achtergrond, zonder knop of foto ernaast → gratis consult → Genius Wefts → eerlijk advies met quote (W03) → onderhoud (W02) → tarieven → verzorging. Prijzen per lengte met een gouden schakelaar, zoals bij voor en na, in plaats van een tabel met zestien bedragen.
- **Fotostijl:** de boog van de spiegels in de salon, met een dun gouden lijntje (`.photo-arch`, voor liggende foto's `.photo-arch-wide`). Geldt voor alle foto's behalve de opening van de homepage. De foto zoomt zacht uit bij het in beeld komen en zacht in bij hover. Het afspraakblok onderaan de homepage is zelf zo'n boog, met de salonfoto (S04) in brons die langzaam door de ruimte schuift.
- **Fotoplekken blijven zichtbaar:** een plek zonder foto staat als lege plek met de code, tot de foto in het beheer is geplaatst.

## Bron van waarheid

- Neon (Postgres) is leidend voor alle NovaLuxe-afspraken. De iCloud-agenda is een synchronisatielaag.
- Prijzen, behandeltijden, openingstijden, uitzonderingen, blokkades en boekingsregels staan in de database. Jessie wijzigt ze in de admin, zonder deploy.
- Bedragen worden opgeslagen in centen. Tijdstippen staan als `timestamptz` (UTC). Businesslogica rekent in `Europe/Amsterdam`.

## Afspraakaanvragen

- Een klant doet altijd een aanvraag (`pending`). Pas na acceptatie door Jessie wordt die `confirmed` en gaat de bevestigingsmail eruit.
- Klanten kunnen niet zelf annuleren of verplaatsen.
- Een `pending` aanvraag houdt het tijdslot vast tot `expires_at`:
  - `expires_at = least(created_at + pendingHoldHours, start_at)`. Een aanvraag kan dus nooit pas na het begin van de afspraak verlopen.
  - Startwaarde van `pendingHoldHours` is 12 (instelbaar).
  - De beschikbaarheid telt een `pending` aanvraag met `expires_at <= now()` als vrij. De juistheid hangt dus niet af van een cronjob.
  - In de boekingstransactie worden verlopen aanvragen eerst op `expired` gezet. Daarna pas volgt de insert, zodat de exclusion constraint (`pending`/`confirmed`) ze niet meer meetelt.
- Dubbele boekingen voorkomen we op drie niveaus:
  1. de server rekent de beschikbaarheid opnieuw uit;
  2. een transactie met advisory lock;
  3. een exclusion constraint op `tstzrange(start_at, end_at)`.

## Datamodel (Fase 8)

- **Neon:** project `novaluxe` (`lingering-star-28236795`) in `aws-eu-central-1` (Frankfurt), Postgres 18.
  - De app gebruikt de pooled verbinding.
  - Migraties gebruiken de directe verbinding.
- **Twee Neon-branches:**
  - `main` is productie. Vercel gebruikt hem, en lokaal staat hij in `.env.production.local`.
  - `dev` is voor lokale ontwikkeling en testdata, in `.env.local`.
  - `npm run db:migrate` werkt op `dev`. `npm run db:migrate:prod` werkt bewust op productie.
  - Na een schemawijziging migreer je eerst `dev`, dan pas productie, vóór de deploy die het nieuwe schema nodig heeft.
- **Catalogus:**
  - `treatments` is wat de klant in stap 2 kiest. `publiclyBookable = false` voor een nieuwe plaatsing.
  - `treatment_variants` bevat prijs en duur per afwerking, lengte en banen. Een lege prijs of duur betekent incompleet en niet boekbaar.
  - `treatment_options` bevat nail art en verwijderen vóór een nieuwe set. Met `priceConfirmed` worden onbevestigde prijzen nooit als feit getoond.
  - `treatment_option_rules` legt vast bij welke behandelingen en welk soort variant een optie kan.
- **Planning:**
  - `business_hours`: lokale tijden per weekdag. Meerdere rijen per dag zijn vaste pauzes.
  - `availability_exceptions`: per datum gesloten of afwijkende tijden.
  - `blocked_periods`: pauze, vakantie, privé.
  - `settings`: sleutel-waarde, gecontroleerd met Zod in `src/domain/settings.ts`, met een standaardwaarde per sleutel.
- **Boekingen:**
  - `appointments` bewaart een momentopname van naam, prijs en duur.
  - `appointment_options`, `appointment_events` (logboek) en `customers` (uniek op `lower(email)`).
  - `extension_releases`: eenmalige vrijgave na een consult, met het token alleen als hash.
- **Afgedwongen in de database:**
  - geen overlap tussen `pending` en `confirmed` (exclusion constraint);
  - een aanvraag verloopt nooit na de start;
  - nail-artomschrijving alleen als nail art is gevraagd;
  - geldige weekdagen en tijdvakken.
- **Seed:** voegt alleen ontbrekende rijen toe en overschrijft nooit wijzigingen van Jessie (`npm run db:seed`).
- **Later:** admin-accounts, uploads, e-mail en agenda-sync krijgen hun tabellen in hun eigen fase.

## Admin-inloggen (Fase 9)

- **Geen openbare registratie.** Beheerders worden aangemaakt met `npm run admin:create`, dat een willekeurig wachtwoord genereert. Daarna wijzigt de beheerder het zelf onder Account.
- **Wachtwoorden:** scrypt (N=2¹⁷, r=8, p=1, 64 bytes), met de parameters in de hash zodat ze later verhoogd kunnen worden.
  - Minimaal 12 tekens.
  - Ook een onbekend e-mailadres krijgt een hashcontrole, zodat de responstijd niet verraadt of een account bestaat.
- **Sessies:** een willekeurig token van 32 bytes in een cookie.
  - De cookie is `httpOnly`, `SameSite=Lax`, en in productie `Secure` met het `__Host-`-voorvoegsel.
  - In de database staat alleen de SHA-256-hash van het token.
  - Een sessie geldt 30 dagen.
  - Bij een wachtwoordwijziging worden andere sessies beëindigd.
- **Autorisatie:**
  - `requireAdmin()` in elke adminpagina en elke serveractie.
  - `proxy.ts` stuurt alleen optimistisch door als er geen cookie is.
  - Serveracties zijn met de Origin-controle van Next.js beschermd tegen CSRF.
- **Rate limiting:** maximaal 5 mislukte pogingen per e-mailadres en 20 per IP-adres per 15 minuten.
  - De sleutels staan als HMAC met `AUTH_SECRET` in de database.
  - Een geslaagde login wist de teller voor dat e-mailadres.
- **Cache Components:** het lezen van de sessie gebeurt binnen `<Suspense>`. De adminpagina's zijn partial prerendered.

## Instellingenbeheer (Fase 12)

- **Behandelingen:** Jessie past per variant de prijs, de duur en aan/uit aan, en per behandeling aan/uit.
  - Een lege prijs of duur betekent "nog niet online te boeken".
  - Nieuwe behandelingen toevoegen kan nog niet; dat bouwen we pas als er vraag naar is.
- **Extra opties:**
  - Nail art: prijs per nagel. De extra tijd staat onder Instellingen.
  - Verwijderen vóór een nieuwe set: prijs, duur, en "prijs klopt en mag op de website".
- **Openingstijden:**
  - De vaste week, met per dag een optionele pauze; intern zijn dat twee tijdvakken.
  - Afwijkende dagen: dicht, of andere tijden.
  - Blokkades: van datum en tijd tot datum en tijd. Jessie typt Nederlandse tijd; opgeslagen wordt UTC (`zonedDateTimeToUtc`, getest rond zomer- en wintertijd).
- **Instellingen:** de boekingsregels, uitgelegd in gewone taal, en gecontroleerd met hetzelfde Zod-schema als bij het lezen.
- **Cache:**
  - Na een wijziging roept de serveractie `updateTag()` aan, zodat de publieke site direct bijgewerkt is.
  - Blokkades hebben geen publieke cache; daar vernieuwt `refresh()` alleen het adminscherm.
- **Formulieren:**
  - React leegt formulieren standaard na een actie. `ActionForm` voorkomt dat, zodat invoer na een foutmelding blijft staan.
  - Alleen formulieren die iets toevoegen worden na succes leeggemaakt.
- **Tests:** `npm test` (node:test) voor de geldinvoer en de tijdzone-omzetting.

## Reserveringsflow (Fase 10)

- **Stappen:** categorie → behandeling → afwerking en opties (alleen als er iets te kiezen is) → datum en tijd → gegevens → controle → "Afspraak aanvragen".
  - Keuzes blijven bewaard bij teruggaan.
  - Een deep link kiest alvast iets: `?categorie=nagels` of `?behandeling=<slug>`.
- **Beschikbaarheid:**
  - wordt berekend op de server (`src/domain/availability.ts`, getest) via `GET /api/beschikbaarheid`;
  - openingstijden of een afwijking voor die datum, min bevestigde afspraken, niet-verlopen aanvragen en blokkades;
  - met de behandelduur plus opties plus de nail-artbuffer, de tijdstappen, de minimale aanvraagtijd, de maximale weken vooruit, en "klaar vóór sluitingstijd".
- **Opslaan** (`src/server/booking/request.ts`): één transactie met een advisory lock.
  1. Verlopen aanvragen op `expired` zetten, met een regel in het logboek.
  2. Keuze, prijs en duur vers uit de database halen.
  3. De tijd opnieuw toetsen.
  4. De klant opslaan (één per e-mailadres) en de aanvraag als `pending` vastleggen, met een momentopname van de opties.
  - Daarna weigert de exclusion constraint nog overlap.
  - Getest: bij twee gelijktijdige aanvragen slaagt er precies één.
- **Een tijdstip dat intussen weg is:** de klant gaat terug naar datum en tijd, met een melding en opnieuw geladen tijden. Alle andere keuzes blijven bewaard.
- **Prijs:** het totaal bevat alleen bevestigde prijzen. Nail art (€ 1 per nagel) en een onbevestigde meerprijs staan erbij als "volgt".
- **Spam en misbruik:**
  - een honeypot-veld en een minimale invultijd van 4 seconden (bots krijgen dezelfde bevestigingspagina);
  - maximaal 5 aanvragen per uur per IP-adres (`rate_limit_events`, HMAC-sleutels);
  - invoercontrole met Zod op de server.
- **Na versturen:** `/reserveren/ontvangen`, met de goedgekeurde tekst en zonder persoonsgegevens in de URL.

## Afsprakenbeheer (Fase 11)

- **Schermen:**
  - *Vandaag*: open aanvragen (met hoe lang de tijd nog wordt vastgehouden), de agenda van vandaag en morgen;
  - *Afspraken*: Aanvragen, Komend en Eerder;
  - een detailpagina per afspraak met klant, behandeling, opties, nail art, opmerking, prijs, notitie voor Jessie, andere afspraken van de klant en een logboek;
  - *Afspraak toevoegen* voor afspraken die Jessie zelf maakt (telefonisch, in de salon). Die zijn meteen bevestigd. Het e-mailadres van de klant is daarbij optioneel; `customers.email` mag daarom leeg zijn (migratie 0004).
- **Acties per status** (`src/domain/appointment.ts`, getest):
  - aanvraag: bevestigen of afwijzen;
  - verlopen aanvraag waarvan de tijd nog komt: alsnog bevestigen, als de tijd nog vrij is;
  - bevestigd en nog niet begonnen: verplaatsen of annuleren;
  - bevestigd en begonnen: geweest, niet gekomen of annuleren;
  - geweest en niet gekomen kunnen naar elkaar worden gecorrigeerd.
  - Afwijzen en annuleren staan ingeklapt, zodat ze niet per ongeluk gebeuren. Elke wijziging komt in het logboek.
- **Plannen door Jessie** (verplaatsen, zelf toevoegen):
  - de klantregels (minimale aanvraagtijd, weken vooruit) gelden niet;
  - nooit over een andere afspraak of lopende aanvraag heen;
  - buiten de openingstijden of over een blokkade alleen met het vinkje "Toch inplannen".
- **Eén lock voor alles:** online aanvragen, bevestigen, verplaatsen, zelf toevoegen en aanvragen via een vrijgavelink gebruiken dezelfde advisory lock en dezelfde bouwstenen (`src/server/booking/core.ts`). De exclusion constraint blijft het laatste vangnet.
- **Nog geen berichten aan de klant:** de e-mail volgt in Fase 13. Tot die tijd meldt het beheer bij bevestigen en afwijzen dat Jessie de klant zelf moet inlichten.

## Vrijgave nieuwe plaatsing (extensions)

- Gekozen: een **eenmalige link met token** (eenvoudigste veilige vorm). Geen klantaccount en geen vlag die de openbare flow verandert.
- **Jessie maakt de vrijgave** bij een extensions-afspraak van de klant (meestal het consult):
  - lengte en banen, de duur (verplicht, want die staat nog niet in de prijslijst), de prijs (leeg = prijslijst), een optionele aanbetaling en kleurafspraken;
  - "Link werkt tot en met": standaard ingevuld op 4 weken, per link aan te passen;
  - de link wordt één keer getoond om te kopiëren. In de database staat alleen de SHA-256-hash van het token.
- **De klant** opent `/reserveren/plaatsing/<token>`:
  - ziet wat er is afgesproken en kiest een tijd uit de vrije tijden voor precies die duur, met dezelfde regels als de openbare flow;
  - de pagina wordt niet geïndexeerd en stuurt geen referrer mee;
  - het resultaat is een gewone aanvraag (`source = release`) die Jessie bevestigt.
- **Hoe vaak de link werkt:** zolang er geen lopende aanvraag of bevestigde afspraak aan hangt. Wordt de aanvraag afgewezen of verloopt die, dan kan de klant met dezelfde link een andere tijd kiezen (tot de einddatum). Bij bevestigen wordt `used_at` gezet. Jessie kan een link intrekken.
- **Aanbetaling:** alleen bedrag en "ontvangen ja/nee". Geen betaalintegratie (masterprompt §30).
- Basis-URL van de link: `SITE_URL`, of anders het adres waarop het beheer draait.

## Caching

- `cacheComponents` staat aan. Catalogus, openingstijden en instellingen worden gelezen via `"use cache"` met een tag uit `src/server/cache-tags.ts`.
- Publieke pagina's blijven statisch. Een adminwijziging roept `updateTag(...)` aan en is daarna direct zichtbaar, zonder deploy.

## Boekingsregels (startwaarden, instelbaar)

| Regel | Startwaarde |
|---|---|
| Tijdslotinterval | 15 minuten |
| Minimaal vooraf | 12 uur |
| Maximaal vooruit | 8 weken |
| Behandeling klaar vóór sluitingstijd | ja |
| Pending-termijn | 12 uur |
| Nail-artbuffer | 15 minuten |
| Gratis consult extensions | 15 minuten |

## Openingstijden (startwaarden, instelbaar)

| Dag | Tijden |
|---|---|
| Ma–wo, vr | 09:00–18:00 |
| Do | 09:00–20:00 |
| Za | 09:00–14:00 |
| Zo | gesloten |

## Behandelingen

- **Nail art** kan alleen bij gellak, BIAB en acryl, niet bij manicure naturel.
  - Toon "€ 1 per nagel". Reken geen eindtotaal uit.
  - De klant beschrijft wat ze wil en kan maximaal 3 voorbeeldfoto's toevoegen.
  - De extra tijd is de instelbare `nailArtDefaultBufferMinutes`. Jessie beoordeelt de aanvraag vóór bevestiging.
- **Verwijderen** (acryl, BIAB, gellak/rubber base) duurt 20 minuten.
  - Als toevoeging vóór een nieuwe set: ook +20 minuten.
  - Prijs en duur zijn instelbaar. De €15-regel is nog onbevestigd.
- **Acryl babyboom/colourboom:** de nieuwe set is technisch aanwezig, maar *incompleet* zolang de duur ontbreekt. Opvullen kan niet online.
- **Een variant zonder duur** is niet publiek boekbaar. We verzinnen geen tijden.
- **Extensions:**
  - Omhoogplaatsen (1–4 banen) mag ook door nieuwe klanten worden aangevraagd. Online boekbaar zodra de duur bekend is.
  - Een nieuwe plaatsing kan alleen via een vrijgave door Jessie na het consult: een eenmalige, gehashte link met vervaldatum.
  - De aanbetaling is alleen een status die Jessie bijhoudt. Er komt geen betaalintegratie.

## E-mail

- Workflow:
  - nieuwe aanvraag → melding naar Jessie;
  - nieuw contactbericht → melding naar Jessie (antwoorden gaat direct naar de afzender);
  - bevestigd → bevestigingsmail naar de klant, altijd (ook bij een afspraak die Jessie zelf invoert, als ze het vinkje laat staan);
  - afgewezen, geannuleerd of verplaatst → Jessie kiest met een vinkje (standaard aan) of de klant een mail krijgt.
- Er is één server-side `MailService` (`src/server/mail`) met één adapter per provider. Afzender en ontvangers zijn centraal instelbaar. We gebruiken geen voorlopig adres alsof het definitief is.
- **Verzenden via Jessies eigen Gmail (besluit 2026-11-09):** gratis, klanten zien haar bekende adres, antwoorden komen in haar inbox en verstuurde mails staan bij "Verzonden". Jessie koppelt zelf in **Beheer → E-mail** met haar Gmail-adres en een app-wachtwoord van Google (daarvoor moet verificatie in 2 stappen aan staan). Zelfde voorwaarden als bij iCloud:
  - het app-wachtwoord staat versleuteld in de database (AES-256-GCM, eigen sleutel afgeleid van AUTH_SECRET, `src/server/secret.ts`) en wordt nooit teruggetoond, gelogd of naar de browser gestuurd;
  - koppelen lukt pas als inloggen werkt; Jessie krijgt dan meteen een testmail;
  - ontkoppelen wist het wachtwoord.
- Versturen via SMTP (`smtp.gmail.com`, poort 465) met nodemailer. Gmail staat ruim genoeg mails per dag toe voor een salon.
- **Logboek zonder kopieën:** elke mail krijgt een regel in `mail_messages` (soort, afspraak of bericht, status, fout in gewone taal). Inhoud en adres worden pas bij het versturen opgehaald; de regel verdwijnt met de afspraak of het bericht. Voordat een mail weggaat, wordt gecontroleerd of hij nog klopt (geen bevestiging voor een intussen geannuleerde afspraak).
- **Mislukt?** De site probeert het nog twee keer (bij het openen van het beheer en met de vaste taak, elk uur), tot een dag na de aanleiding. Bij een geweigerd app-wachtwoord stopt dat, tot Jessie opnieuw koppelt of een testmail lukt. Het beheer toont per afspraak welke mails zijn verstuurd, met "Alsnog versturen", en het menu telt mislukte mails.
- Zonder koppeling gaan meldingen voor Jessie nergens heen (ze ziet alles in het beheer) en zegt het beheer bij een afspraak dat ze de klant zelf moet inlichten.
- Klantmails zijn in de ik-vorm van Jessie, met behandeling, tijd, prijs (prijzen in overleg als "in overleg") en adres. Wijzigen of afzeggen gaat via bellen of antwoorden op de mail; online kan dat niet.
- Links in mails gebruiken `SITE_URL`, anders het productieadres van Vercel.

## Foto's op de website

- **Beheer → Foto's**, in drie delen:
  - *Voor en na*: twee foto's per paar, op de homepage als transformatie (maximaal drie, bij Werk). Het resultaat golft van boven naar beneden over het voor, met een zachte golvende rand die zijwaarts meedeint en een lichtstreep. Daarna veert het resultaat zacht op zijn plek en flonkeren even drie ✦-sterretjes uit het logo. Zolang de foto in beeld is, wisselt hij vanzelf tussen voor en na; foto's naast elkaar wisselen om de beurt, niet tegelijk. Een schakelaar Voor / Na onderin laat zien wat je ziet; kiezen of op de foto tikken zet het vanzelf wisselen stil. Met "minder beweging" ingesteld start niets vanzelf en is het een rustige overgang. (Een schuifregelaar en drie statische varianten zijn afgewezen.)
  - *Werk*: losse foto's; op de homepage staan de eerste acht, in Jessies volgorde (zonder foto's staan er lege plekken);
  - *Vaste plekken*: één foto per shotcode uit `PHOTO-SHOTLIST.md` (`src/config/photo-shots.ts`). Zonder foto staat er een lege plek met de code.
  - Per foto een optioneel onderschrift, een beschrijving (alt-tekst) en welk deel zichtbaar moet blijven bij bijsnijden (boven, midden, onder).
- **Staande foto's eerst:** Jessie levert vooral staand aan. Alle fotoplekken zijn daarom staand (4:5, 3:4 of 2:3) of vierkant; de liggende plekken en de banden van 21:9 zijn omgezet.
- **Verwerking:**
  - de browser verkleint de foto eerst tot 2000 px (canvas; dat laat ook de metadata achter);
  - de server controleert met `sharp` of het echt een JPG, PNG of WebP is, zet de foto rechtop, verkleint tot maximaal 2000 px, slaat op als JPG (kwaliteit 90) en verwijdert alle metadata (zoals de GPS-locatie);
  - een foto met een korte zijde onder 600 px wordt geweigerd;
  - serveracties accepteren maximaal 4 MB (Vercel staat 4,5 MB per verzoek toe).
- **Opslag** achter een kleine interface (`src/server/storage`):
  - productie: **Vercel Blob**, store `novaluxe-fotos` in fra1, openbaar (de foto's staan toch op de website), via `BLOB_READ_WRITE_TOKEN` (in Vercel als Secret sinds 2026-12-03, niet meer uit te lezen);
  - lokaal zonder token: `public/uploads` (niet in git);
  - in de database (`images`, `site_photos`, `gallery_items`) staan alleen de verwijzing en de afmetingen;
  - vervangen of verwijderen ruimt het oude bestand op.
- Na elke wijziging ververst `updateTag("photos")` de website direct.

## Uploads

- Private object storage achter een kleine storage-interface, zodat de provider vervangbaar is.
- Maximaal 3 afbeeldingen per aanvraag. Type en grootte worden server-side gecontroleerd.
- Ze worden verwijderd na een instelbare bewaartermijn.

## iCloud

- Eerst een losstaande spike met een test-Apple-ID, niet met het account van Jessie.
- **Koppelen via het beheer (besluit 2026-11-09, wijkt bewust af van de masterprompt):** Jessie koppelt haar agenda zelf in het beheer met haar Apple ID en een app-specifiek wachtwoord. Apple biedt geen andere nette toegang tot de agenda. Voorwaarden:
  - het wachtwoord staat versleuteld in de database (AES-256-GCM); de sleutel staat alleen in een Vercel-geheim, nooit in de database of de broncode;
  - het wachtwoord wordt nooit teruggetoond, gelogd of naar de browser gestuurd; het beheer toont alleen "gekoppeld" met het Apple ID, en "ontkoppelen" wist het;
  - ontsleutelen gebeurt alleen op de server, op het moment van synchroniseren;
  - het beheer legt stap voor stap uit hoe Jessie het app-specifieke wachtwoord maakt en hoe ze het bij Apple intrekt;
  - dit wordt pas gebouwd als de spike (met een test-Apple-ID via `.env.icloud-spike`) betrouwbaar is gebleken.
- Daarbuiten blijft de regel: geen iCloud-inloggegevens in broncode of logs.
- **De koppeling (gebouwd na de geslaagde spike):** `src/server/calendar/sync.ts`.
  - Bevestigde afspraken staan als item in de agenda "NovaLuxe" in Jessies iCloud; annuleren haalt het item weg, verplaatsen in NovaLuxe verplaatst het item (met If-Match).
  - Uit de agenda's die Jessie aanvinkt lezen we begin, einde en titel, plus de naam van de agenda (`calendar_busy_blocks`). Die tijden zijn online niet te boeken; in het beheer gelden ze als blokkade (waarschuwing, Jessie kan toch inplannen). Vandaag en Afspraken → Komend tonen ze tussen de NovaLuxe-afspraken, met de titel zoals op haar iPhone.
  - Verschuift of verwijdert Jessie een NovaLuxe-item op haar iPhone, dan wordt dat een afwijking. Jessie kiest in het beheer: de tijd van de iPhone overnemen (nooit over een andere afspraak heen), het item terugzetten, of bij verwijderen de afspraak annuleren.
  - De sleutel voor het wachtwoord wordt met HKDF afgeleid van `AUTH_SECRET`; er is geen extra geheim nodig. Wordt `AUTH_SECRET` vervangen, dan koppelt Jessie opnieuw.
  - **Wanneer:** NovaLuxe werkt de agenda bij direct na elke wijziging in het beheer, via `after()` als de laatste ronde ouder is dan vijf minuten wanneer iemand vrije tijden opvraagt of het beheer opent, en elk uur via de vaste taak van Vercel (`vercel.json`, `/api/cron/agenda`; sinds 2026-12 elk uur in plaats van elk kwartier, zodat de Neon-database kan slapen). Er loopt nooit meer dan één ronde tegelijk (claim in `calendar_connection.sync_started_at`).
- Bij voorkeur een aparte agenda "NovaLuxe".
- Van afspraken in haar eigen agenda's slaan we begin, einde, bezet/vrij en de titel op (besluit 2026-11-12, eerst alleen begin en einde): Jessie wil in het beheer zien wie er komt. Beschrijving, locatie en deelnemers lezen we niet. De titels gaan mee in de privacyverklaring; ontkoppelen wist ze. Jessie bepaalt zelf welke agenda's meetellen.
- Wijzigingen op de iPhone overschrijven nooit stilzwijgend de database. We detecteren de afwijking en Jessie kiest in de admin wat er gebeurt.
- De integratie komt pas in de kern van de applicatie als de spike betrouwbaar blijkt.
- De spike staat los van de app in `spike/icloud/` (handleiding en beoordeling: `docs/icloud-spike.md`). CalDAV via tsdav, iCalendar via ical.js; geen eigen XML- of ICS-trucs. Herhalingen rollen we zelf uit, zodat we niet afhangen van server-uitrol door iCloud.
- Schrijven gebeurt altijd met If-Match (ETag). Een verouderde ETag moet geweigerd worden (412); zo wordt niets stil overschreven.

## SEO (Fase 16)

- **Metadata per pagina** via `pageMetadata()` (src/lib/seo.ts): eigen titel, beschrijving, canonieke URL en Open Graph. Titels in gewone taal met plaats: "Extensions in Kijkduin, Den Haag", "Nagels in Kijkduin, Den Haag". Geen opsomming van zoekwoorden.
- **Deelafbeelding per pagina** (`opengraph-image.tsx`): het logo op ivoor met een foto van die pagina in de boog. Zonder tekst, want de letters van de site zijn niet als TTF beschikbaar. De foto komt van de vaste plekken (E01 extensions, N03 nagels, J01 over Jessie, S03 contact, S01 reserveren, S04 home).
- **Structured data:** schema.org `BeautySalon` op elke openbare pagina (src/components/site/salon-json-ld.tsx), met adres, telefoon, coördinaten, openingstijden uit het beheer en Instagram, Facebook en TikTok. Geen prijsklasse, reviews of beoordelingen: die gegevens hebben we niet.
- **sitemap.xml en robots.txt:** alleen de zes openbare pagina's. Beheer, `/api`, de bevestigingspagina en de plaatsingslinks staan erbuiten. Previews van Vercel: alles dicht.

## Toegankelijkheid (Fase 17)

- **Gecontroleerd op 2026-12-02** met axe-core (WCAG 2.2 A/AA en best practices) op alle openbare pagina's, de afspraakwizard, het inlogscherm en alle beheerpagina's: geen meldingen meer. Daarnaast is het tekstcontrast per element gemeten en zijn het toetsenbord, de focus en de foutmeldingen met de hand nagelopen.
- **Focus:** overal een zichtbare focusrand. De gouden knop krijgt een donkere ring met een crème rand eromheen, zodat hij op ivoor én op brons te zien is. Blokken op brons gebruiken `onBronze` (src/components/page/bronze-backdrop.tsx): een crème focusrand en een zachte schaduw achter de tekst boven de foto.
- **Formulieren:** elk veld heeft een label. Fouten staan in tekst ("Let op: …"), nooit alleen in kleur, en zijn via `aria-describedby` aan het veld gekoppeld. Na een fout gaat de focus naar het eerste foute veld. Verplichte velden hebben `aria-required`, en het contactformulier legt het sterretje uit. De rand van een invoerveld heeft minstens 3:1 contrast.
- **Wizard:** de kop van elke nieuwe stap krijgt de focus. Gekozen kaarten, dagen en tijden zijn ook voor schermlezers als gekozen te herkennen (`aria-pressed` of een radioknop).
- **Beweging:** met "minder beweging" staan de onthulling bij het scrollen, de schuivende salonfoto's en het vanzelf wisselen van voor en na stil. Bij voor en na zet kiezen of op de foto tikken het wisselen ook stil.
- **Links naar buiten** die in een nieuw venster openen, zeggen dat ook tegen schermlezers.

## Performance (Fase 18)

- **Gemeten op 2026-12-02** op de live site (PageSpeed Insights gaf geen antwoord: de gratis limiet was op). Homepage: grootste beeld na 0,4 s, geen verspringing (CLS 0), JavaScript ±160 kB over de lijn, waarvan het meeste het vaste deel van React en Next is.
- **Grootste beeld bovenaan (LCP):** de foto in de opening wordt vooraf geladen (`preload`; `priority` is verouderd in Next 16). De bronzen openingen hadden hun salonfoto op "lazy" staan, terwijl die op mobiel het grootste beeld is. Die laadt nu meteen, op kwaliteit 50: op 38% dekking in het brons zie je het verschil niet. Het logo in de kopregel laadt meteen (`loading="eager"`) maar zonder voorladen.
- **Afbeeldingen:** AVIF waar de browser dat kan, anders WebP. De verkleinde versies blijven 31 dagen in de cache van Vercel (`minimumCacheTTL`). Dat kan veilig, want een vervangen foto krijgt een nieuw adres.
- **Lettertypen:** de cursieve Familjen Grotesk werd op elke pagina geladen maar nergens gebruikt, en is weg. Allura (de quote van Jessie) wordt niet meer voorgeladen, omdat die quote lager op de pagina staat.
- **Geen verspringing op /reserveren (performance):** de wizard komt pas in de browser binnen. Zijn plek houdt al de hoogte van de eerste stap aan, zodat "Hulp nodig bij het kiezen" niet meer verschuift.

## Responsive (Fase 19)

- **Getest op 2026-12-03** op 320, 375, 390, 430, 768, 1024, 1280, 1440 en 1920 px. Alle openbare pagina's en alle beheerpagina's zijn automatisch gecontroleerd op horizontale overloop, elementen buiten beeld, tikvlakken onder 24 px en tekst onder 12 px. Daarna zijn de homepage, de prijslijsten, de wizard (alle stappen) en het beheer met de hand nagekeken op telefoon, tablet en desktop.
- **Beheermenu:** knoppen van 40 px hoog in plaats van kleine tekstlinks, met de huidige pagina in donker. Op de telefoon staan ze in één rij die je opzij veegt, en de huidige pagina schuift vanzelf naar het midden (src/components/admin/admin-nav-links.tsx). Vanaf tablet lopen de knoppen door op de volgende regel. Het aantal nieuwe aanvragen, berichten en dergelijke staat als gouden bolletje in de knop; een mail die niet is verstuurd als rood bolletje.
- **Wizard op de telefoon:**
  - Bij "Kies je afwerking" staat de prijs onder de naam.
  - Vorige/volgende maand zijn ronde pijlknoppen.
  - Na het kiezen van een tijd blijft "Verder naar je gegevens" onderin het scherm staan, omdat de lijst met tijden lang kan zijn.
- **Lange e-mailadressen en woorden** breken af in plaats van de pagina breder te maken: in de controlestap, in het beheer en standaard op `body` (`overflow-wrap: break-word`).
- **Tikvlakken in het beheer:** terug-links, stille knoppen ("Verwijderen") en de tabbladen bij Afspraken zijn minstens 44 px hoog of passen op 320 px. Vinkjes en rondjes worden niet meer smaller geperst (`shrink-0`).

## Productieklaar (Fase 20)

- **Foutpagina's in gewone taal:**
  - Een onbekend adres geeft een echte 404 met de gewone kop en voet van de site, plus knoppen naar Afspraak maken en de homepage (src/app/not-found.tsx).
  - Een onverwachte fout (bijvoorbeeld de database even onbereikbaar) toont "Er ging even iets mis" met Opnieuw proberen. Op de site ook het telefoonnummer; in het beheer de geruststelling dat niets verloren is (`error.tsx` in `(site)` en `admin`).
  - Als zelfs de opmaak niet laadt, vangt src/app/global-error.tsx het op, met eigen eenvoudige opmaak.
  - Bezoekers zien nooit de technische melding; in de browser wordt alleen de `digest` gelogd, de echte fout staat in de logs van Vercel.
- **Beveiligingsheaders** op elke pagina (next.config.ts): `nosniff`, `Referrer-Policy`, geen frames van andere sites (`X-Frame-Options` en `frame-ancestors`), formulieren alleen naar de eigen site, en camera, microfoon, locatie en betalen uit. HSTS zet Vercel zelf.
  - Geen volledige script-CSP: die vraagt een nonce per verzoek en maakt de vooraf gebouwde pagina's dynamisch (trager, en meer databaseverkeer).
- **Controle bij oplevering:**
  - Alle serveracties in het beheer controleren zelf of er een beheerder is ingelogd (`requireAdmin`). Openbaar zijn alleen contact, afspraak aanvragen, plaatsing aanvragen, inloggen en uitloggen; die valideren hun invoer en hebben een honeypot of rate limit.
  - `/api/beschikbaarheid` is openbaar en alleen-lezen. Hij leest wel de database, dus de Vercel Firewall laat per IP-adres maximaal 60 aanvragen per minuut door; daarboven volgt een 429 (regel "Beschikbaarheid: max 60 per minuut per IP", sinds 2026-12-03). De wizard vraagt de tijden alleen op bij de stap Moment of na een andere keuze, dus een bezoeker komt daar niet in de buurt. Aanpassen kan in het Vercel-dashboard onder Firewall, of met `vercel firewall rules`.
  - `/api/cron/agenda` vraagt `CRON_SECRET`.
  - Geen geheimen in browsercode: alle sleutels staan in Vercel en worden alleen op de server gelezen.
- **Neon-verbruik:** op 2026-12-03 ongeveer 30 van de 100 gratis CU-uren per maand (geschat uit de eerste dagen), met de taak van elk uur.
- **`.env.example`** bevat alle variabelen die de code gebruikt, met uitleg. De ongebruikte component `PageStub` is weg.

## Infrastructuur

- **Vercel-project:** `novaluxe` (`prj_fDPRn3wbSlpEiL78kBJpNWO7vVHw`).
  - Gekoppeld aan GitHub `online-evolution/novaluxe`: elke push naar `main` deployt naar productie.
  - Functions draaien in `fra1` (Frankfurt), naast de database.
  - `DATABASE_URL` en `DATABASE_URL_UNPOOLED` staan er als sensitive variabelen.
  - Domein: `www.nova-luxe.nl` (sinds 2026-12-02; `nova-luxe.nl` stuurt door naar www). `SITE_URL` staat in Vercel (alleen productie) op `https://www.nova-luxe.nl`.
  - Het oude adres `novaluxe-seven.vercel.app` stuurt door naar het domein (next.config.ts), behalve `/api`.
  - Productie mag in Google; previews van Vercel staan op noindex (src/app/layout.tsx).
  - Google Search Console: domeinproperty `nova-luxe.nl`, geverifieerd via een TXT-record `google-site-verification=…` bij de DNS van de domeinprovider (sinds 2026-12-03). Dat record laten staan, anders vervalt de verificatie. Sitemap `https://www.nova-luxe.nl/sitemap.xml` is ingediend.
  - `CRON_SECRET` staat in Vercel (productie, sensitive, sinds 2026-12-02): alleen Vercel kan `/api/cron/agenda` starten, zodat niemand anders de database wakker kan houden.

- **Vercel Pro** (sinds 2026-11-09): commercieel gebruik is toegestaan, en de vaste taak `/api/cron/agenda` draait elk uur (vaker houdt de Neon-database wakker).
