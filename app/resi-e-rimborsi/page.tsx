// app/resi-e-rimborsi/page.tsx
import LegalLayout from "../components/LegalLayout";

export default function ResiPage() {
  return (
    <LegalLayout
      eyebrow="Documenti legali"
      title="Resi e Rimborsi"
      updated="21 luglio 2026"
    >
      <section>
        <h2>1. Diritto di recesso</h2>
        <p>
          Hai <strong>30 giorni</strong> di tempo dalla consegna per
          restituire un capo o richiederne il cambio taglia, senza dover
          fornire alcuna motivazione.
        </p>
      </section>

      <section>
        <h2>2. Condizioni per il reso</h2>
        <ul>
          <li>Il capo non deve essere stato lavato né indossato</li>
          <li>Le etichette originali devono essere ancora attaccate</li>
          <li>Il prodotto deve essere nella confezione originale, se possibile</li>
        </ul>
      </section>

      <section>
        <h2>3. Come effettuare un reso</h2>
        <p>
          Scrivici a{" "}
          <a href="/contatti" className="font-bold underline">
            contatti
          </a>{" "}
          indicando il numero d&apos;ordine e il motivo del reso (cambio
          taglia o rimborso). Ti risponderemo con le istruzioni per la
          spedizione del reso entro 24-48 ore.
        </p>
      </section>

      <section>
        <h2>4. Costi di spedizione del reso</h2>
        <p>
          Il primo cambio taglia su un ordine è gratuito. Per resi con
          richiesta di rimborso, salvo il caso di prodotto difettoso o
          errore nella spedizione, le spese di spedizione del reso sono a
          carico del cliente.
        </p>
      </section>

      <section>
        <h2>5. Tempi di rimborso</h2>
        <p>
          Una volta ricevuto e controllato il capo restituito, elaboriamo il
          rimborso entro 5 giorni lavorativi, con lo stesso metodo di
          pagamento usato per l&apos;acquisto. I tempi di accredito
          dipendono poi dalla tua banca o dal circuito di pagamento
          utilizzato.
        </p>
      </section>

      <section>
        <h2>6. Prodotti difettosi o errori di spedizione</h2>
        <p>
          Se ricevi un capo danneggiato, difettoso o diverso da quanto
          ordinato, contattaci entro 14 giorni dalla consegna: in questi
          casi copriamo noi tutte le spese di reso e sostituzione.
        </p>
      </section>
    </LegalLayout>
  );
}
