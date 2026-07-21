// app/cookie-policy/page.tsx
import LegalLayout from "../components/LegalLayout";

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      eyebrow="Documenti legali"
      title="Cookie Policy"
      updated="21 luglio 2026"
    >
      <section>
        <h2>1. Cosa sono i cookie</h2>
        <p>
          I cookie sono piccoli file di testo che i siti visitati inviano al
          tuo browser, dove vengono memorizzati per essere ritrasmessi agli
          stessi siti alla visita successiva. Servono a far funzionare
          correttamente il sito e a migliorare la tua esperienza di
          navigazione.
        </p>
      </section>

      <section>
        <h2>2. Che tipo di cookie usiamo</h2>
        <ul>
          <li>
            <strong>Cookie tecnici/necessari</strong>: indispensabili per il
            funzionamento del sito (es. mantenere il carrello, la sessione di
            accesso al tuo account). Non possono essere disattivati.
          </li>
          <li>
            <strong>Cookie di funzionalità</strong>: ricordano le tue
            preferenze per offrirti un&apos;esperienza personalizzata.
          </li>
          <li>
            <strong>Cookie analitici</strong>: ci aiutano a capire come viene
            usato il sito, in forma aggregata, per migliorarlo.
          </li>
          <li>
            <strong>Cookie di terze parti</strong>: impostati da servizi
            esterni che usiamo, come Shopify per il checkout e la gestione
            del carrello.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Come gestire i cookie</h2>
        <p>
          Puoi gestire o disattivare i cookie dalle impostazioni del tuo
          browser in qualsiasi momento. Tieni presente che disattivare i
          cookie tecnici potrebbe impedire il corretto funzionamento del
          carrello e del checkout.
        </p>
      </section>

      <section>
        <h2>4. Cookie di terze parti</h2>
        <p>
          Questo sito si appoggia a Shopify per la gestione di carrello,
          checkout e account cliente: nell&apos;ambito di questi servizi
          Shopify può impostare propri cookie tecnici, secondo la sua
          informativa privacy.
        </p>
      </section>
    </LegalLayout>
  );
}
