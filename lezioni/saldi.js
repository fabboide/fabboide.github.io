/* =====================================================================
   SALDI DELLE LEZIONI

   Una riga per studente. I primi quattro campi li decidi tu (o li scrivo
   io quando me lo dici), gli ultimi quattro si aggiornano da soli ogni
   notte leggendo il calendario.

     "sophie-6zk": {
       nome: "Sophie",                        come la saluta la pagina
       pacchetto: 10,                         quante lezioni ha comprato
       inizio: "2026-09-15",                  da quando si conta
       fatte_prima: 3,                        lezioni gia fatte prima di quella data

       fatte: 4, prenotate: 1, rimaste: 5,    calcolati dal calendario, non toccare a mano
       passate: [                             le lezioni gia fatte, con data e ora
         "2026-09-17T11:00:00+02:00"
       ],
       prossime: [                            le lezioni gia prenotate
         { quando: "2026-09-17T10:00:00+02:00",
           gestisci: "https://cal.com/booking/xxxx?changes=true" }
       ]
     }

   LE MAIL NON STANNO QUI. Questo file e pubblico, quindi gli indirizzi
   delle studentesse vivono sul computer di Fabio, in
   Documents/talkwithfabio/mail-studenti.json. Il conteggio notturno legge
   di la per riconoscere le lezioni sul calendario, e qui scrive solo i
   numeri. Per far partire il conteggio di uno studente nuovo si aggiunge
   una riga a quel file, non a questo.

   Le date in "quando" sono istanti precisi: la pagina le mostra nel fuso
   orario dello studente, qualunque sia, perche a convertirle ci pensa il
   suo browser.

   Il campo "gestisci" e il link della singola prenotazione su Cal.com:
   apre la pagina dove lo studente sposta o disdice da solo, e la
   disdetta arriva a Fabio via mail. Lo pesca il conteggio notturno dalla
   descrizione dell'evento. Se manca, la pagina mostra solo l'orario e
   resta il "scrivimi" sotto l'elenco.

   Il campo "nota" compare nella pagina e lo legge lo studente. Per gli
   appunti tuoi usa "promemoria", che la pagina ignora.

   Il codice ("sophie-6zk") e il suo indirizzo personale:
   talkwithfabio.com/lezioni/?c=sophie-6zk

   Il conteggio automatico guarda solo il calendario principale, e conta
   un evento come lezione di quella persona quando la sua mail e tra gli
   invitati. Le lezioni Preply stanno su un altro calendario, quindi non
   entrano nel conto. Senza mail nel file privato il conteggio resta
   fermo e i numeri vanno messi a mano.

   Questo file e pubblico, come tutto il sito: niente cognomi, niente
   mail, niente cifre pagate, codici difficili da indovinare.
   ===================================================================== */

var SALDI_AGGIORNATO = "5 dicembre 2026, 14:19";

var SALDI = {

  "luis-q4m": {
    nome: "Luis",
    pacchetto: 8,
    inizio: "2026-09-28",
    fatte_prima: 0,
    fatte: 7,
    prenotate: 1,
    rimaste: 0,
    passate: [
      "2026-10-09T17:00:00+02:00",
      "2026-10-12T16:30:00+02:00",
      "2026-10-15T16:30:00+02:00",
      "2026-10-22T16:30:00+02:00",
      "2026-10-29T16:30:00+01:00",
      "2026-11-20T16:00:00+01:00",
      "2026-12-04T15:30:00+01:00"
    ],
    prossime: [
      { quando: "2026-12-11T15:30:00+01:00", fine: "2026-12-11T16:20:00+01:00", gestisci: "https://cal.com/booking/8NF6oRPh9hDxDv5uUEJG98?changes=true" }
    ],
    promemoria: "Per Fabio: quella del 9 ottobre alle 9:00 non c'è più sul calendario, l'ha spostata lui: adesso è il 9 alle 17:00, prenotata da Cal.com il 7 ottobre, e quella la conto. · Le lezioni di agosto e inizio settembre (27/8, 28/8, 3/9, 10/9) restano fuori da questo pacchetto: il conteggio parte dal 28 settembre."
  },

  "elena-8qw": {
    nome: "Elena",
    pacchetto: 2,
    inizio: "2026-09-15",
    fatte_prima: 0,
    fatte: 0,
    prenotate: 0,
    rimaste: 2,
    passate: [],
    prossime: [],
    promemoria: "Per Fabio: aggiungi la mail di Elena a mail-studenti.json e il conteggio diventa automatico."
  },

  "sophie-6zk": {
    nome: "Sophie",
    pacchetto: 20,
    inizio: "2026-08-26",
    fatte_prima: 0,
    fatte: 14,
    prenotate: 3,
    rimaste: 3,
    passate: [
      "2026-08-26T12:00:00+02:00",
      "2026-09-01T12:00:00+02:00",
      "2026-09-10T12:00:00+02:00",
      "2026-09-17T11:00:00+02:00",
      "2026-09-21T13:00:00+02:00",
      "2026-10-09T15:00:00+02:00",
      "2026-10-16T15:00:00+02:00",
      "2026-10-23T12:00:00+02:00",
      "2026-10-30T10:30:00+01:00",
      "2026-11-03T11:30:00+01:00",
      "2026-11-10T12:00:00+01:00",
      "2026-11-16T18:00:00+01:00",
      "2026-11-26T10:00:00+01:00",
      "2026-12-03T15:00:00+01:00"
    ],
    prossime: [
      { quando: "2026-12-10T16:00:00+01:00", fine: "2026-12-10T16:50:00+01:00", gestisci: "https://cal.com/booking/pEvuqvHAZuXHg6Wgn2mNGo?changes=true" },
      { quando: "2026-12-17T17:00:00+01:00", fine: "2026-12-17T17:50:00+01:00", gestisci: "https://cal.com/booking/1BQZyd6ris6ZEbA85F33RA?changes=true" },
      { quando: "2026-12-23T18:00:00+01:00", fine: "2026-12-23T18:50:00+01:00", gestisci: "https://cal.com/booking/4LTPEz2UMwssouGw94Bv3g?changes=true" }
    ]
  },

  "rafaela-yrd": {
    nome: "Rafaela",
    pacchetto: 46,
    inizio: "2026-09-15",
    fatte_prima: 0,
    fatte: 15,
    prenotate: 11,
    rimaste: 20,
    passate: [
      "2026-09-21T14:00:00+02:00",
      "2026-10-15T09:30:00+02:00",
      "2026-10-16T09:30:00+02:00",
      "2026-10-19T09:00:00+02:00",
      "2026-11-12T09:30:00+01:00",
      "2026-11-16T09:00:00+01:00",
      "2026-11-24T09:30:00+01:00",
      "2026-11-25T09:00:00+01:00",
      "2026-11-26T09:00:00+01:00",
      "2026-11-27T09:30:00+01:00",
      "2026-11-30T09:00:00+01:00",
      "2026-12-01T09:30:00+01:00",
      "2026-12-02T10:00:00+01:00",
      "2026-12-03T09:30:00+01:00",
      "2026-12-04T09:30:00+01:00"
    ],
    prossime: [
      { quando: "2026-12-07T09:00:00+01:00", fine: "2026-12-07T09:50:00+01:00", gestisci: "https://cal.com/booking/hutYXqUi6L2U1pGXGMa8qw?changes=true" },
      { quando: "2026-12-09T09:30:00+01:00", fine: "2026-12-09T10:20:00+01:00", gestisci: "https://cal.com/booking/f55dCmKwAWefKiCo4YRaDL?changes=true" },
      { quando: "2026-12-09T10:30:00+01:00", fine: "2026-12-09T11:20:00+01:00", gestisci: "https://cal.com/booking/qXX5ducekmcD8cTJxXreVq?changes=true" },
      { quando: "2026-12-10T09:30:00+01:00", fine: "2026-12-10T10:20:00+01:00", gestisci: "https://cal.com/booking/jnBUVDzWmSipnYz56oDU7t?changes=true" },
      { quando: "2026-12-11T09:30:00+01:00", fine: "2026-12-11T10:20:00+01:00", gestisci: "https://cal.com/booking/i1jxxzDEj9ZkP6pr61E1bs?changes=true" },
      { quando: "2026-12-14T09:00:00+01:00", fine: "2026-12-14T09:50:00+01:00", gestisci: "https://cal.com/booking/dewi9deaQc6SqhVPgGN9zS?changes=true" },
      { quando: "2026-12-15T09:30:00+01:00", fine: "2026-12-15T10:20:00+01:00", gestisci: "https://cal.com/booking/cxuLcReESvxQyzoms9YtJK?changes=true" },
      { quando: "2026-12-16T09:30:00+01:00", fine: "2026-12-16T10:20:00+01:00", gestisci: "https://cal.com/booking/hGvtNv1fzZC4hiJfidJLbo?changes=true" },
      { quando: "2026-12-17T09:30:00+01:00", fine: "2026-12-17T10:20:00+01:00", gestisci: "https://cal.com/booking/gLwDBU1ZTcR4DCx92edSQK?changes=true" },
      { quando: "2026-12-17T10:30:00+01:00", fine: "2026-12-17T11:20:00+01:00", gestisci: "https://cal.com/booking/wcoY7nQpvwmmsN3zwt4qQR?changes=true" },
      { quando: "2026-12-18T09:00:00+01:00", fine: "2026-12-18T09:50:00+01:00", gestisci: "https://cal.com/booking/gxSz7gAjaoyXY4CZtKzZTQ?changes=true" }
    ],
    promemoria: "Per Fabio: Rafaela prenota con tre indirizzi diversi, scritti ogni volta un po' diversamente. Sono tutti registrati: due in mail-studenti.json e il terzo nel segreto MAIL_STUDENTI_EXTRA su GitHub, quindi adesso le sue lezioni vengono contate tutte."
  },

  "kristina-xix": {
    nome: "Kristina",
    pacchetto: 6,
    inizio: "2026-09-21",
    fatte_prima: 0,
    fatte: 2,
    prenotate: 0,
    rimaste: 4,
    passate: [
      "2026-10-09T18:00:00+02:00",
      "2026-10-16T17:00:00+02:00"
    ],
    prossime: []
  },

  "robmarie-7vc": {
    nome: "Rob & Marie",
    pacchetto: 2,
    inizio: "2026-10-12",
    fatte_prima: 0,
    fatte: 2,
    prenotate: 0,
    rimaste: 0,
    passate: [
      "2026-10-28T12:00:00+01:00",
      "2026-11-11T13:00:00+01:00"
    ],
    prossime: []
  },

  "catherina-d4h": {
    nome: "Catherina & Nunzio",
    pacchetto: 4,
    inizio: "2026-11-09",
    fatte_prima: 0,
    fatte: 2,
    prenotate: 2,
    rimaste: 0,
    passate: [
      "2026-11-26T11:00:00+01:00",
      "2026-12-03T11:00:00+01:00"
    ],
    prossime: [
      { quando: "2026-12-10T11:00:00+01:00", fine: "2026-12-10T11:50:00+01:00", gestisci: "https://cal.com/booking/gX8VqJERhRTDm8s25G2W3Y?changes=true" },
      { quando: "2026-12-18T10:00:00+01:00", fine: "2026-12-18T10:50:00+01:00", gestisci: "https://cal.com/booking/odC4TZwuwAoestt7Z1yvJh?changes=true" }
    ]
  },

  "ellie-3mw": {
    nome: "Ellie",
    pacchetto: 1,
    inizio: "2026-10-12",
    fatte_prima: 0,
    fatte: 1,
    prenotate: 0,
    rimaste: 0,
    passate: [
      "2026-10-26T13:00:00+01:00"
    ],
    prossime: []
  }

};
