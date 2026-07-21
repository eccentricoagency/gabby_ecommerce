// app/termini/page.tsx
import LegalLayout from "../components/LegalLayout";

export default function TerminiPage() {
  return (
    <LegalLayout
      eyebrow="Documenti legali"
      title="Termini e Condizioni"
      updated="21 luglio 2026"
    >
      <section>
        <h2>1. Chi siamo</h2>
        <p>
          Il negozio online Gabby16Bit (&quot;noi&quot;, &quot;il
          negozio&quot;) vende felpe, t-shirt, cappelli e accessori legati al
          brand Gabby16Bit. Utilizzando questo sito accetti i termini
          descritti in questa pagina.
        </p>
      </section>

      <section>
        <h2>2. Prodotti e prezzi</h2>
        <p>
          Facciamo il possibile per mostrare descrizioni, immagini e prezzi
          accurati. I prezzi sono espressi in Euro e comprensivi di IVA dove
          applicabile; eventuali costi di spedizione sono indicati
          separatamente al checkout prima della conferma d&apos;ordine.
        </p>
      </section>

      <section>
        <h2>3. Ordini e conferma d&apos;acquisto</h2>
        <p>
          Effettuando un ordine dichiari di avere almeno 18 anni o di avere
          il consenso di un genitore/tutore. Riceverai un&apos;email di
          conferma non appena l&apos;ordine viene elaborato con successo. Ci
          riserviamo il diritto di rifiutare o cancellare un ordine in caso di
          errori evidenti nel prezzo, indisponibilità del prodotto o sospetta
          frode.
        </p>
      </section>

      <section>
        <h2>4. Pagamenti</h2>
        <p>
          I pagamenti sono gestiti in modo sicuro tramite Shopify e i suoi
          fornitori di pagamento (carta di credito/debito, PayPal, Apple Pay,
          Google Pay). Non memorizziamo mai i dati completi della tua carta
          sui nostri server.
        </p>
      </section>

      <section>
        <h2>5. Spedizioni</h2>
        <p>
          Spediamo in tutta Italia. I tempi e i costi di spedizione sono
          indicati al checkout e nella pagina dedicata alle{" "}
          <a href="/resi-e-rimborsi" className="font-bold underline">
            spedizioni e resi
          </a>
          .
        </p>
      </section>

      <section>
        <h2>6. Diritto di recesso</h2>
        <p>
          Hai diritto di recedere dal contratto senza necessità di
          motivazione secondo le tempistiche indicate nella pagina{" "}
          <a href="/resi-e-rimborsi" className="font-bold underline">
            Resi e Rimborsi
          </a>
          , che costituisce parte integrante di questi termini.
        </p>
      </section>

      <section>
        <h2>7. Proprietà intellettuale</h2>
        <p>
          Il nome Gabby16Bit, il logo, le grafiche e tutti i contenuti del
          sito sono di proprietà del negozio o dei rispettivi licenziatari e
          non possono essere riprodotti senza autorizzazione scritta.
        </p>
      </section>

      <section>
        <h2>8. Limitazione di responsabilità</h2>
        <p>
          Nei limiti consentiti dalla legge, non siamo responsabili per danni
          indiretti derivanti dall&apos;uso del sito o dei prodotti acquistati,
          salvo i casi di dolo o colpa grave.
        </p>
      </section>

      <section>
        <h2>9. Legge applicabile e foro competente</h2>
        <p>
          Questi termini sono regolati dalla legge italiana. Per qualsiasi
          controversia, se sei un consumatore, è competente il foro del tuo
          luogo di residenza.
        </p>
      </section>
    </LegalLayout>
  );
}
