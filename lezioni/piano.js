/* ===================================================================
   PIANI DELLE LEZIONI

   Lo scrive scripts/pubblica-da-drive.mjs: non toccarlo a mano, la
   prossima pubblicazione lo riscrive. Per cambiare il piano di uno
   studente si mette un file piano__CODICE.json nella cartella Drive
   "Uscita sito" (lo fa Claude dopo gli appunti della lezione).

   File pubblico: niente mail, niente cognomi, niente note private.
   =================================================================== */

var PIANO_AGGIORNATO = "2 dicembre 2026, 05:58";

var PIANO = {

  "ari-p49": {
    "nome": "Ari",
    "aggiornato": "23 novembre 2026",
    "ultima": {
      "quando": "2026-11-23T22:00:00+01:00",
      "fatto": [
        "Che figuraccia! Le figuracce raccontate",
        "Era già partito! Quando arrivi tardi"
      ]
    },
    "prossima": {
      "quando": "2026-11-25T22:00:00+01:00",
      "obiettivo": "Un mistero da risolvere, facendo le domande giuste. Più attività, meno grammatica.",
      "attivita": [
        {
          "titolo": "Riscaldamento",
          "href": "",
          "nota": "Una figuraccia di questa settimana?"
        },
        {
          "titolo": "Chi è stato?",
          "href": "",
          "nota": "Trova il colpevole"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "La volta che...",
        "href": "",
        "nota": "Se non l'hai ancora mandato: un vocale di 60-90 secondi su Preply, vero o inventato?"
      }
    ]
  },

  "bianca-hco": {
    "nome": "Bianca",
    "aggiornato": "23 novembre 2026",
    "ultima": {
      "quando": "2026-11-23T15:00:00+01:00",
      "fatto": [
        "What did you see? Guess my holiday photos, then yours"
      ]
    },
    "prossima": {
      "quando": "2026-11-30T13:30:00+01:00",
      "obiettivo": "Only Italian! Tell a holiday: where you went, what you saw and did, how it was.",
      "attivita": [
        {
          "titolo": "-tto, -so, -sto",
          "href": "",
          "nota": "fatto, preso, visto: the past forms everybody uses"
        },
        {
          "titolo": "A voice postcard",
          "href": "",
          "nota": "Your holiday in 3 sentences"
        },
        {
          "titolo": "There and back",
          "href": "",
          "nota": "Draw my friend's trip on the map, then tell me yours"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "3 photos from your phone",
        "href": "",
        "nota": "One sentence each with fatto, visto or preso. I'll guess them before you show me!"
      },
      {
        "titolo": "Dialogues to repeat",
        "href": "https://talkwithfabio.com/dialoghi/",
        "nota": "Read aloud, then hide your lines and say them again"
      }
    ]
  },

  "brett-fjh": {
    "nome": "Brett",
    "aggiornato": "23 novembre 2026",
    "ultima": {
      "quando": "2026-11-23T18:00:00+01:00",
      "fatto": [
        "The address book: names, numbers and details",
        "The weather: Che tempo fa?"
      ]
    },
    "prossima": {
      "quando": "2026-11-30T18:00:00+01:00",
      "obiettivo": "Say whose things they are: il mio, il tuo, di Marco...",
      "attivita": [
        {
          "titolo": "Warm-up",
          "href": "",
          "nota": "What's the weather like? What's your phone number?"
        },
        {
          "titolo": "Whose is it?",
          "href": "",
          "nota": "A new lesson, step by step"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Numbers 1 to 1000",
        "href": "https://talkwithfabio.com/esercizi/numeri/",
        "nota": "Phone numbers and prices"
      },
      {
        "titolo": "Che tempo fa?",
        "href": "https://talkwithfabio.com/esercizi/che-tempo-fa/",
        "nota": "The weather words and the 60-second game"
      }
    ]
  },

  "catherina-d4h": {
    "nome": "Catherina & Nunzio",
    "aggiornato": "9 novembre 2026",
    "ultima": {
      "quando": "2026-11-09T12:30:00+01:00",
      "fatto": [
        "Conversation practice"
      ]
    },
    "prossima": {
      "quando": "2026-11-10T11:00:00+01:00",
      "obiettivo": "Talk to each other in Italian, not just to the teacher.",
      "attivita": [
        {
          "titolo": "Noi due: conversation games for two",
          "href": "",
          "nota": "We play it together"
        }
      ]
    },
    "compiti": []
  },

  "elena-8qw": {
    "nome": "Elena",
    "aggiornato": "1 dicembre 2026",
    "ultima": {
      "quando": "2026-12-01T17:30:00+01:00",
      "fatto": [
        "Le preposizioni semplici e articolate"
      ]
    },
    "prossima": {
      "quando": "2026-12-04T17:00:00+01:00",
      "obiettivo": "Le preposizioni dentro il parlato di tutti i giorni: dal dentista, sul divano, in macchina, da tre anni.",
      "attivita": [
        {
          "titolo": "Al volo",
          "href": "",
          "nota": "Domande di tutti i giorni: la preposizione deve uscire da sola"
        },
        {
          "titolo": "Sembra uguale",
          "href": "",
          "nota": "A casa o in casa? In macchina o con la macchina? Spiegami la differenza"
        },
        {
          "titolo": "Parole bomba",
          "href": "",
          "nota": "Racconti per due minuti e ogni 15 secondi cade una preposizione"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "La guida in PDF",
        "href": "",
        "nota": "Le preposizioni nella vita di tutti i giorni: te la manda Fabio"
      },
      {
        "titolo": "Prepositions, simple and articulated",
        "href": "https://talkwithfabio.com/esercizi/preposizioni/",
        "nota": "Ogni giro costruisce frasi nuove"
      }
    ]
  },

  "ellie-3mw": {
    "nome": "Ellie",
    "aggiornato": "17 novembre 2026",
    "ultima": {
      "quando": "2026-11-17T15:00:00+01:00",
      "fatto": [
        "The weather: Che tempo fa?",
        "The body: mi fa male la testa"
      ]
    },
    "prossima": {
      "quando": "2026-11-18T15:00:00+01:00",
      "obiettivo": "Read Italian signs and say what you can and can't do: posso, non posso, devo.",
      "attivita": [
        {
          "titolo": "Warm-up",
          "href": "",
          "nota": "What's the weather like? Does anything hurt?"
        },
        {
          "titolo": "Can I?",
          "href": "",
          "nota": "Help Kim at the museum and on the train"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Che tempo fa?",
        "href": "https://talkwithfabio.com/esercizi/che-tempo-fa/",
        "nota": "The weather words with audio and the 60-second game"
      },
      {
        "titolo": "Describing people",
        "href": "https://talkwithfabio.com/esercizi/descrivere/",
        "nota": "Flashcards: the body and more"
      }
    ]
  },

  "igor-nch": {
    "nome": "Igor",
    "aggiornato": "2 novembre 2026",
    "ultima": {
      "quando": "2026-11-02T11:00:00+01:00",
      "fatto": [
        "Conversazione: la vacanza a Cipro"
      ]
    },
    "prossima": {
      "quando": "2026-11-09T11:00:00+01:00",
      "obiettivo": "Raccontare la vacanza al passato, adesso che sei tornato: passato prossimo e imperfetto insieme.",
      "attivita": [
        {
          "titolo": "Il ritorno",
          "href": "",
          "nota": "Cipro e Polonia a confronto: più caldo di, meno caro di"
        },
        {
          "titolo": "Il Compressore: la vacanza a Cipro",
          "href": "",
          "nota": "Lo stesso racconto in 90, 60 e 40 secondi"
        },
        {
          "titolo": "Conversazione",
          "href": "",
          "nota": "La cosa più bella del viaggio, un imprevisto, un consiglio per chi ci va"
        },
        {
          "titolo": "Questa domenica, Olly",
          "href": "",
          "nota": "Dalla seconda strofa alla fine"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Passato prossimo",
        "href": "https://talkwithfabio.com/esercizi/passato-prossimo/",
        "nota": "Essere o avere? Per raccontare il viaggio"
      },
      {
        "titolo": "Prepositions, simple and articulated",
        "href": "https://talkwithfabio.com/esercizi/preposizioni/",
        "nota": "A Cipro, in Polonia, al mare"
      }
    ]
  },

  "igork-t7n": {
    "nome": "Igor",
    "aggiornato": "27 ottobre 2026",
    "ultima": {
      "quando": "2026-10-21T10:30:00+02:00",
      "fatto": [
        "Verbs review",
        "Free conversation: Italian music and your kitchen",
        "Harry Potter",
        "First fluency exercise"
      ]
    },
    "prossima": {
      "quando": "2026-10-27T10:30:00+01:00",
      "obiettivo": "A whole lesson on fluency. Keep talking without stopping: communication first, perfect grammar second.",
      "attivita": [
        {
          "titolo": "Fluency: the three workouts",
          "href": "",
          "nota": "We do this one together"
        },
        {
          "titolo": "Fewer pauses, longer turns",
          "href": "",
          "nota": "Short rounds, you speak, I keep the time"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Ready-made phrases, out loud",
        "href": "https://talkwithfabio.com/esercizi/prime-frasi/",
        "nota": "The fastest way to stop pausing: have the phrase ready before you need it"
      }
    ]
  },

  "igorm-v8q": {
    "nome": "Igor",
    "aggiornato": "27 ottobre 2026",
    "ultima": {
      "quando": "2026-10-15T13:00:00+02:00",
      "fatto": [
        "Exploring New York on Street View",
        "Describing a city and finding your way around it"
      ]
    },
    "prossima": {
      "quando": "",
      "obiettivo": "Be the guide and be the tourist: show me a city, then ask me about mine, and keep going without switching to English.",
      "attivita": [
        {
          "titolo": "Back to 75 Fulton Street",
          "href": "",
          "nota": "We start again exactly where we stopped"
        },
        {
          "titolo": "You guide me through New York",
          "href": "",
          "nota": "Describe what we see, I ask the questions"
        },
        {
          "titolo": "Then I guide you through Pinerolo",
          "href": "",
          "nota": "This time the questions are yours"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Prepositions: a, in, da, and al, alla, nella",
        "href": "https://talkwithfabio.com/esercizi/preposizioni/",
        "nota": "The group Le articolate. Ten minutes, the sentences are always new"
      },
      {
        "titolo": "Ready-made phrases, out loud",
        "href": "https://talkwithfabio.com/esercizi/prime-frasi/",
        "nota": "The same idea as our chunks. Say them out loud, do not just read them"
      }
    ]
  },

  "jasmine-jo9": {
    "nome": "Jasmine",
    "aggiornato": "23 novembre 2026",
    "ultima": {
      "quando": "2026-11-23T20:00:00+01:00",
      "fatto": [
        "What did you see? Guess my holiday photos, then yours"
      ]
    },
    "prossima": {
      "quando": "2026-11-30T20:00:00+01:00",
      "obiettivo": "Tell me about your photos, then tell me about a crazy day. Just conversation.",
      "attivita": [
        {
          "titolo": "Your 3 photos",
          "href": "",
          "nota": "I guess them before you show me!"
        },
        {
          "titolo": "What a day!",
          "href": "",
          "nota": "A new lesson, all speaking"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "3 photos from your phone",
        "href": "",
        "nota": "One sentence each with fatto, visto or preso. No studying!"
      },
      {
        "titolo": "First phrases",
        "href": "https://talkwithfabio.com/esercizi/prime-frasi/",
        "nota": "Five minutes, no studying: listen and repeat"
      }
    ]
  },

  "luana-zqy": {
    "nome": "Luana",
    "aggiornato": "23 novembre 2026",
    "ultima": {
      "quando": "2026-11-23T21:00:00+01:00",
      "fatto": [
        "Free conversation"
      ]
    },
    "prossima": {
      "quando": "2026-11-30T21:00:00+01:00",
      "obiettivo": "Describe a person: what they look like, what they are like, what they must and mustn't do.",
      "attivita": [
        {
          "titolo": "Your list",
          "href": "",
          "nota": "Read it to me and I ask questions"
        },
        {
          "titolo": "Personality words",
          "href": "",
          "nota": "Simpatico or simpatica? Opposites game"
        },
        {
          "titolo": "Your favourite characters",
          "href": "",
          "nota": "Would they be a good partner? You defend, I attack!"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "The list",
        "href": "",
        "nota": "Your ideal partner: write the list and bring it to the lesson"
      },
      {
        "titolo": "Your story in Italian",
        "href": "",
        "nota": "Still waiting: the plot in 5-6 lines"
      }
    ]
  },

  "luis-q4m": {
    "nome": "Luis",
    "aggiornato": "29 ottobre 2026",
    "ultima": {
      "quando": "2026-10-29T16:30:00+01:00",
      "fatto": [
        "Describing people: quick review",
        "Clothes: we started today"
      ]
    },
    "prossima": {
      "quando": "",
      "obiettivo": "A short warm-up with verbs, more clothes, then half an hour of conversation.",
      "attivita": [
        {
          "titolo": "Verb roulette",
          "href": "",
          "nota": "Five to ten minutes"
        },
        {
          "titolo": "Il guardaroba",
          "href": "",
          "nota": "Clothes and colours: maglietta rossa, pantaloni neri"
        },
        {
          "titolo": "Conversation, 30 minutes",
          "href": "",
          "nota": "Real people, your childhood, and free talk"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Chi è? Guess who, on your own",
        "href": "https://talkwithfabio.com/esercizi/indovina-chi/",
        "nota": "Level 2 or 3: you write the questions"
      },
      {
        "titolo": "Describing people",
        "href": "https://talkwithfabio.com/esercizi/descrivere/",
        "nota": "Look at the clothes and colours"
      }
    ]
  },

  "rafaela-yrd": {
    "nome": "Rafaela",
    "aggiornato": "16 novembre 2026",
    "ultima": {
      "quando": "2026-11-12T09:30:00+01:00",
      "fatto": [
        "The weather: Che tempo fa?",
        "My postcards and True or made up?"
      ]
    },
    "prossima": {
      "quando": "2026-11-17T09:30:00+01:00",
      "obiettivo": "Say what the weather is like where you are: fa caldo, c'è il sole, piove...",
      "attivita": [
        {
          "titolo": "fa, c'è or alone?",
          "href": "",
          "nota": "Sort the weather words and find the rule"
        },
        {
          "titolo": "Your postcard",
          "href": "",
          "nota": "Your city and today's weather"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Che tempo fa?",
        "href": "https://talkwithfabio.com/esercizi/che-tempo-fa/",
        "nota": "The weather words and the 60-second game"
      },
      {
        "titolo": "The first 190 words",
        "href": "https://talkwithfabio.com/esercizi/parole-a1/",
        "nota": "Ten minutes a day: more words, less English"
      }
    ]
  },

  "robert-zll": {
    "nome": "Robert",
    "aggiornato": "11 novembre 2026",
    "ultima": {
      "quando": "2026-11-05T18:00:00+01:00",
      "fatto": [
        "Describing people: hair and eyes"
      ]
    },
    "prossima": {
      "quando": "",
      "obiettivo": "Describe a person from head to toe: face, height, build, age, beard and glasses. The last step before A2!",
      "attivita": [
        {
          "titolo": "Identikit",
          "href": "",
          "nota": "Find the mystery person by asking questions, first with help, then on your own"
        },
        {
          "titolo": "Your description",
          "href": "",
          "nota": "At the end you describe a person by yourself"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Describing people",
        "href": "https://talkwithfabio.com/esercizi/descrivere/",
        "nota": "Flashcards: hair, face, build, age"
      },
      {
        "titolo": "Guess who, in Italian",
        "href": "https://talkwithfabio.com/esercizi/indovina-chi/",
        "nota": "Practise the questions before the next lesson"
      }
    ]
  },

  "robmarie-7vc": {
    "nome": "Rob & Marie",
    "aggiornato": "16 novembre 2026",
    "ultima": {
      "quando": "2026-11-16T10:00:00+01:00",
      "fatto": [
        "The weather: Che tempo fa?"
      ]
    },
    "prossima": {
      "quando": "",
      "obiettivo": "Say what the weather is like where you are, then a new topic.",
      "attivita": [
        {
          "titolo": "Your weather mission",
          "href": "",
          "nota": "30 seconds each: the weather where you are, and in a city you'd love to be in"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Che tempo fa?",
        "href": "https://talkwithfabio.com/esercizi/che-tempo-fa/",
        "nota": "Together: the words, the 60-second game, then present the TV weather to each other"
      }
    ]
  },

  "samy-k74": {
    "nome": "Samy",
    "aggiornato": "19 novembre 2026",
    "ultima": {
      "quando": "2026-11-19T18:00:00+01:00",
      "fatto": [
        "What shall I wear? Clothes and colours",
        "Can I? Italian signs: posso, non posso, devo"
      ]
    },
    "prossima": {
      "quando": "2026-11-26T18:00:00+01:00",
      "obiettivo": "Tell me your outfit and explain a real sign, then a new lesson: a postcard from Italy.",
      "attivita": [
        {
          "titolo": "Your homework, out loud",
          "href": "",
          "nota": "Your outfit and your sign"
        },
        {
          "titolo": "A postcard",
          "href": "",
          "nota": "Write and tell a postcard from your holiday"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "Describing people",
        "href": "https://talkwithfabio.com/esercizi/descrivere/",
        "nota": "Flashcards: clothes and colours"
      },
      {
        "titolo": "Che tempo fa?",
        "href": "https://talkwithfabio.com/esercizi/che-tempo-fa/",
        "nota": "The weather decides what you wear!"
      },
      {
        "titolo": "Mission 1: your outfit",
        "href": "",
        "nota": "Describe what you wear today in 3 sentences, with the colours"
      },
      {
        "titolo": "Mission 2: a real sign",
        "href": "",
        "nota": "Take a photo of a sign and explain it: puoi, non puoi, devi"
      }
    ]
  },

  "sophie-6zk": {
    "nome": "Sophie",
    "aggiornato": "26 novembre 2026",
    "ultima": {
      "quando": "2026-11-26T10:00:00+01:00",
      "fatto": [
        "Un filmetto: raccontare e consigliare un film",
        "Il treno ha fischiato: fino a «Non avevo veduto mai un uomo vivere come Belluca»"
      ]
    },
    "prossima": {
      "quando": "2026-11-30T17:00:00+01:00",
      "obiettivo": "Tre parti: ripasso di Un filmetto, altri verbi con la sorpresa, e Pirandello da dove ci siamo fermati.",
      "attivita": [
        {
          "titolo": "Ripasso: Un filmetto",
          "href": "",
          "nota": "E i compiti nell'area studenti"
        },
        {
          "titolo": "Verbi con la sorpresa",
          "href": "",
          "nota": "Farcela, metterci, volerci, andarsene, sentirsela..."
        },
        {
          "titolo": "Il treno ha fischiato",
          "href": "",
          "nota": "Da «Non avevo veduto mai un uomo vivere come Belluca»"
        }
      ]
    },
    "compiti": [
      {
        "titolo": "I compiti di Un filmetto",
        "href": "",
        "nota": "Nell'area studenti che ti ha mandato Fabio"
      },
      {
        "titolo": "Rileggere «Il treno ha fischiato»",
        "href": "",
        "nota": "Il pezzo che leggeremo, a voce alta"
      }
    ]
  }

};
