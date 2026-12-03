# Openstaande punten

Alleen punten die nog echt open staan. Besluiten staan in `docs/besluiten.md`.

## Content en bedrijfsgegevens

- [ ] **Behandeltijden extensions:** nieuwe plaatsing en omhoogplaatsen (per 1–4 banen). Tot die tijd niet publiek boekbaar. Het gratis consult (15 minuten) is wel compleet.
- [ ] **Acryl babyboom/colourboom:** behandelduur van de nieuwe set. Tot die tijd incompleet en niet boekbaar.
- [ ] **"Verwijderen bij een nieuwe set: € 15 extra":** de uitleg moet bevestigd worden. Op dit moment opgevat als € 15 voor het verwijderen, náást de prijs van de nieuwe set. Niet als definitief tonen.
- [ ] **Bewaartermijn** van voorbeeldfoto's voor nail art.
- [ ] **Bewaartermijn contactberichten:** berichten via het contactformulier blijven nu staan tot Jessie ze verwijdert (Beheer → Berichten). Termijn vaststellen en automatisch opruimen; vermelden in de privacyverklaring.
- [ ] **Gmail koppelen voor Jessie** (Beheer → E-mail): verificatie in 2 stappen aan, een app-wachtwoord "NovaLuxe" maken en koppelen. Afzender en antwoordadres zijn dan haar Gmail; meldingen gaan standaard naar hetzelfde adres (in te stellen).
- [ ] **Eigen beheerderswachtwoord opbergen:** het nieuwe wachtwoord van info@online-evolution.nl staat lokaal in `.env.admin-productie`. In een wachtwoordmanager zetten, daarna dat bestand verwijderen.
- [ ] **Inloggegevens aan Jessie geven:** haar beheerdersaccount (bynovaluxe.beauty@gmail.com) staat op productie. Het wachtwoord staat lokaal in `.env.jessie-beheer`: veilig doorgeven, daarna dat bestand verwijderen. Jessie kan het wijzigen onder Account.
- [ ] **Privacyverklaring en algemene voorwaarden:** de inhoud aanleveren. Nodig vanwege persoonsgegevens en foto-uploads (AVG). Vermelden dat de titels van afspraken uit Jessies iCloud-agenda (vaak een klantnaam) in het beheer worden bewaard.

## Merk en beeld

- [ ] **Prijslijst-afbeelding** aanleveren, voor het kalibreren van de kleuren.
- [ ] **Foto's plaatsen** in het beheer onder Foto's: werk, voor en na, en de vaste plekken (shotcodes). Alleen met toestemming van herkenbare klanten.
- [ ] **Nieuwe fotografie** van Jessie en de salon (gepland deze week). Zie `PHOTO-SHOTLIST.md`.

## Techniek en infrastructuur

- [ ] **Nail-artfoto's van klanten** (privé uploads): Vercel Blob kan ook privé opslaan en is al gekoppeld. Nog te bouwen, samen met de bewaartermijn. Tot die tijd beschrijft de klant het ontwerp in tekst.
- [ ] **`BLOB_READ_WRITE_TOKEN` in Vercel als "sensitive" markeren** (Vercel meldt hem nu als leesbaar geheim).
- [ ] **iCloud koppelen voor Jessie:** de koppeling staat klaar (Beheer → iCloud). Jessie maakt een app-specifiek wachtwoord en koppelt zelf. Daarna samen controleren dat de bezette tijden kloppen met haar iPhone.
- [ ] **Beschikbaarheid afschermen tegen bots (optioneel):** `/api/beschikbaarheid` is openbaar (de reserveerpagina gebruikt hem) en leest de database. Een bot die hem blijft aanroepen houdt Neon wakker. Nu geen teken van misbruik; Neon zit op ongeveer 30 van de 100 CU-uur per maand. Komt dat wel, dan een rate-limitregel in de Vercel Firewall (bijv. 60 aanroepen per minuut per IP).
