// app/privacy/page.tsx
import LegalLayout from "../components/LegalLayout";

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Documenti legali"
      title="Privacy Policy"
      updated="21 luglio 2026"
    >
      <section>
        <h2>1. Titolare del trattamento</h2>
        <p>
          Il titolare del trattamento dei dati raccolti tramite questo sito è
          Gabby16Bit. Per qualsiasi richiesta relativa alla privacy puoi
          scrivere a{" "}
          <a href="mailto:privacy@gabby16bit.com" className="font-bold underline">
            privacy@gabby16bit.com
          </a>
          .
        </p>
      </section>

      <section>
        <h2>2. Quali dati raccogliamo</h2>
        <ul>
          <li>Dati identificativi e di contatto (nome, email, indirizzo)</li>
          <li>Dati relativi agli ordini e alla cronologia acquisti</li>
          <li>Dati di navigazione e cookie tecnici/analitici</li>
          <li>
            Dati di pagamento, gestiti direttamente dal provider di pagamento
            e mai memorizzati sui nostri server
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Finalità del trattamento</h2>
        <p>
          Utilizziamo i tuoi dati per: gestire il tuo account e i tuoi
          ordini, elaborare pagamenti e spedizioni, rispondere alle richieste
          di assistenza, inviarti comunicazioni relative agli ordini e,
          previo consenso, newsletter e comunicazioni promozionali.
        </p>
      </section>

      <section>
        <h2>4. Base giuridica</h2>
        <p>
          Trattiamo i tuoi dati sulla base dell&apos;esecuzione del
          contratto (per ordini e account), del legittimo interesse (per la
          sicurezza del sito) e del consenso (per newsletter e marketing).
        </p>
      </section>

      <section>
        <h2>5. Conservazione dei dati</h2>
        <p>
          Conserviamo i dati per il tempo necessario a fornire il servizio e
          adempiere agli obblighi di legge (es. fiscali e contabili), dopo di
          che vengono cancellati o anonimizzati.
        </p>
      </section>

      <section>
        <h2>6. Condivisione con terze parti</h2>
        <p>
          I tuoi dati possono essere condivisi con fornitori strettamente
          necessari all&apos;erogazione del servizio: la piattaforma Shopify
          (hosting, checkout, gestione ordini), i corrieri per la consegna e
          i fornitori di servizi di pagamento. Questi soggetti trattano i
          dati solo per le finalità indicate.
        </p>
      </section>

      <section>
        <h2>7. I tuoi diritti</h2>
        <p>
          In qualsiasi momento puoi richiedere l&apos;accesso, la rettifica,
          la cancellazione o la portabilità dei tuoi dati, oppure opporti o
          limitarne il trattamento, scrivendoci ai contatti indicati in
          questa pagina.
        </p>
      </section>

      <section>
        <h2>8. Cookie</h2>
        <p>
          Il sito utilizza cookie tecnici e, previo consenso, cookie
          analitici e di terze parti. Per maggiori dettagli consulta la
          nostra{" "}
          <a href="/cookie-policy" className="font-bold underline">
            Cookie Policy
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
