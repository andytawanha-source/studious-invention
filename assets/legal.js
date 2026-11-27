/* Legal & info pages.
   IMPORTANT: these are TEMPLATES. Fields in <mark> must be completed, and AGB / Widerruf / Datenschutz
   should be checked by a lawyer or a service such as IT-Recht Kanzlei, Händlerbund or Trusted Shops before launch. */
window.NH = window.NH || {};
const TODO_DE = '<p class="todo"><b>Entwurf:</b> Markierte Felder ausfüllen und vor Livegang rechtlich prüfen lassen.</p>';
const TODO_EN = '<p class="todo"><b>Draft:</b> Complete highlighted fields. The German version is legally binding.</p>';

NH.LEGAL = {
  impressum: {
    de: `${TODO_DE}
      <h2>Angaben gemäß § 5 DDG</h2>
      <p><mark>[Firmenname / Rechtsform]</mark><br><mark>[Straße Nr.]</mark><br><mark>[PLZ Ort]</mark><br>Deutschland</p>
      <p><b>Vertreten durch:</b> <mark>[Geschäftsführer/Inhaber]</mark></p>
      <h2>Kontakt</h2><p>Telefon: <mark>[Telefon]</mark><br>E-Mail: service@nordhandel24.de</p>
      <h2>Registereintrag</h2><p>Registergericht: <mark>[Amtsgericht]</mark> · Registernummer: <mark>[HRB …]</mark></p>
      <h2>Umsatzsteuer-ID</h2><p>USt-IdNr. gemäß § 27a UStG: <mark>[DE…]</mark></p>
      <h2>Verpackungsregister</h2><p>LUCID-Registrierungsnummer: <mark>[DE…]</mark></p>
      <h2>WEEE / ElektroG</h2><p>WEEE-Reg.-Nr.: <mark>[DE…]</mark> – Hinweise zur Rücknahme von Altgeräten finden Sie unter „Versand & Zahlung“.</p>
      <h2>Verbraucherstreitbeilegung</h2><p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>`,
    en: `${TODO_EN}<p>The legal notice (Impressum) is provided in German as required by German law. Please switch to German to view it.</p>`
  },
  agb: {
    de: `${TODO_DE}
      <h2>§ 1 Geltungsbereich</h2><p>Diese AGB gelten für alle Bestellungen über den Onlineshop nordhandel24.de zwischen <mark>[Firmenname]</mark> und Verbrauchern sowie Unternehmern.</p>
      <h2>§ 2 Vertragsschluss</h2><p>Die Darstellung der Produkte stellt kein rechtlich bindendes Angebot dar. Durch Klick auf „Zahlungspflichtig bestellen“ geben Sie eine verbindliche Bestellung ab. Der Vertrag kommt mit unserer Auftragsbestätigung per E-Mail zustande.</p>
      <h2>§ 3 Preise und Versandkosten</h2><p>Alle Preise verstehen sich inkl. gesetzlicher Mehrwertsteuer zzgl. Versandkosten.</p>
      <h2>§ 4 Zahlung</h2><p>Es stehen die im Checkout angezeigten Zahlungsarten zur Verfügung.</p>
      <h2>§ 5 Eigentumsvorbehalt</h2><p>Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.</p>
      <h2>§ 6 Gewährleistung</h2><p>Es gelten die gesetzlichen Mängelhaftungsrechte.</p>`,
    en: `${TODO_EN}<p>English translation of the Terms & Conditions will follow. The German version applies.</p>`
  },
  widerruf: {
    de: `${TODO_DE}
      <h2>Widerrufsbelehrung</h2><p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter die Waren in Besitz genommen haben.</p>
      <p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (<mark>[Firmenname, Anschrift]</mark>, service@nordhandel24.de) mittels einer eindeutigen Erklärung über Ihren Entschluss informieren.</p>
      <h2>Folgen des Widerrufs</h2><p>Wenn Sie diesen Vertrag widerrufen, erstatten wir Ihnen alle Zahlungen einschließlich der Lieferkosten unverzüglich, spätestens binnen vierzehn Tagen. <mark>[Wer trägt die Rücksendekosten?]</mark></p>
      <h2>Muster-Widerrufsformular</h2><p>An <mark>[Firmenname, Anschrift, E-Mail]</mark>: Hiermit widerrufe(n) ich/wir den von mir/uns abgeschlossenen Vertrag über den Kauf der folgenden Waren … / Bestellt am … / Erhalten am … / Name, Anschrift / Datum.</p>`,
    en: `${TODO_EN}<h2>Right of withdrawal</h2><p>You have the right to withdraw from this contract within 14 days without giving any reason. Contact service@nordhandel24.de.</p>`
  },
  datenschutz: {
    de: `${TODO_DE}
      <h2>1. Verantwortlicher</h2><p><mark>[Firmenname, Anschrift]</mark>, service@nordhandel24.de</p>
      <h2>2. Hosting</h2><p>Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. Grundlage ist ein Auftragsverarbeitungsvertrag inkl. EU-Standardvertragsklauseln.</p>
      <h2>3. Lokaler Speicher</h2><p>Wir speichern Warenkorb und Sprachauswahl ausschließlich lokal in Ihrem Browser (technisch notwendig, § 25 Abs. 2 TDDDG). Es werden keine Tracking-Cookies eingesetzt.</p>
      <h2>4. Bestellabwicklung</h2><p>Zur Vertragserfüllung verarbeiten wir die bei der Bestellung angegebenen Daten (Art. 6 Abs. 1 lit. b DSGVO) und geben sie an Versanddienstleister (DHL) und Zahlungsanbieter <mark>[…]</mark> weiter.</p>
      <h2>5. Ihre Rechte</h2><p>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch sowie Beschwerde bei einer Aufsichtsbehörde.</p>`,
    en: `${TODO_EN}<p>We store your cart and language choice only locally in your browser. No tracking cookies are used. Hosting: Vercel Inc.</p>`
  },
  versand: {
    de: `<h2>Versand</h2><p>Wir versenden mit DHL innerhalb Deutschlands. Lieferzeit: 1–3 Werktage.</p>
      <ul><li>Versandkosten: 4,95 €</li><li>Kostenloser Versand ab 29 € Bestellwert</li><li>Versand in EU-Länder: <mark>[Preise]</mark></li></ul>
      <h2>Zahlungsarten</h2><p>PayPal, Kreditkarte (Visa, Mastercard), Klarna, Apple Pay, SEPA-Lastschrift <mark>[an Zahlungsanbieter anpassen]</mark>.</p>
      <h2>Bestellstatus</h2><p>Nach dem Versand erhalten Sie eine E-Mail mit DHL-Sendungsnummer.</p>
      <h2>Rücknahme von Elektro-Altgeräten</h2><p><mark>[Pflichthinweise nach ElektroG einfügen]</mark></p>`,
    en: `<h2>Shipping</h2><p>We ship with DHL. Delivery within Germany: 1–3 business days.</p>
      <ul><li>Shipping: €4.95</li><li>Free shipping from €29</li><li>EU shipping: <mark>[rates]</mark></li></ul>
      <h2>Payment</h2><p>PayPal, credit card, Klarna, Apple Pay, SEPA direct debit.</p>
      <h2>Order status</h2><p>You receive a DHL tracking number by email once your order ships.</p>`
  },
  kontakt: {
    de: `<p>Wir helfen Ihnen gern weiter – Mo–Fr 9–16 Uhr.</p><p><b>E-Mail:</b> <a href="mailto:service@nordhandel24.de">service@nordhandel24.de</a><br><b>Telefon:</b> <mark>[Telefon]</mark></p>`,
    en: `<p>We're happy to help – Mon–Fri 9am–4pm (CET).</p><p><b>Email:</b> <a href="mailto:service@nordhandel24.de">service@nordhandel24.de</a><br><b>Phone:</b> <mark>[phone]</mark></p>`
  },
  faq: {
    de: `<h2>Wann wird meine Bestellung verschickt?</h2><p>Bestellungen werktags bis 14 Uhr verlassen in der Regel noch am selben Tag unser Lager.</p>
      <h2>Wie kann ich Ware zurückschicken?</h2><p>Schreiben Sie uns an service@nordhandel24.de – Sie erhalten ein Rücksendeetikett.</p>
      <h2>Liefern Sie ins Ausland?</h2><p>Ja, in viele EU-Länder. Details unter „Versand & Zahlung“.</p>`,
    en: `<h2>When will my order ship?</h2><p>Orders placed on business days before 2pm usually leave our warehouse the same day.</p>
      <h2>How do I return an item?</h2><p>Email service@nordhandel24.de and we'll send you a return label.</p>
      <h2>Do you ship abroad?</h2><p>Yes, to many EU countries. See "Shipping & payment".</p>`
  }
};
