export type AppScreen =
  | 'carosello'
  | 'brindisi'
  | 'vini'
  | 'mappa'
  | 'contatti';

export interface CarouselSlide {
  id: string;
  badge: string;
  badgeVariant?: 'primary' | 'secondary';
  kicker: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  pairing?: string;
  isToast?: boolean;
  isSummary?: boolean;
  location?: string;
  priceBadge?: string;
  voiceSummary: string;
}

export const STAPPO_IMAGES = {
  logoAndOpening:
    'https://lh3.googleusercontent.com/aida/ALJJyrBwo--v7F8kAV9-h3KwcFqmO8scZ0c5pGNJu3yx2PV9NqNAShJNHBwVi23GvzXX52zlAv1WCv0WhciGKXCFNXwiFXbw5GGIGnKa9_3RCcjW3Hk5UJ6KvDMqe3jamJ1lD8Ih3KrJnfY2_xxmFcH0HJcdVwGsoOro2gUcfRrehSdkBNanbyzqHmo9b_ywO83fFQAKrm_OlsIaJJfT8dmloGWrcluJlzhGDAPbuYeb4cpbU5VpB09PEjXf83hy',
  antipastoMare:
    'https://lh3.googleusercontent.com/aida/ALJJyrD6fBuoqX4BGE1qDwTcVGjS0b-4DG3CCzFUy0lG6X1QAS8Lyb9LoxUnpu3feho_VqcUhocLO3m5pIZcIqDVnTS7wlG6vsY3joeBe5Wuc_yy2kz4B6fK38okuh0iSXo4uPuGvPqdZO2Cj6XZe1IpXXJ3pSq-gavHcnwthOX2pQGNE28iAg84aK1QCkMUkJbIlNoX8reui0S47voKvc7F9S4cMZB7r0WLYPZn8aJLsXACy4ZqpxGPZJMW',
  primoCrespelle:
    'https://lh3.googleusercontent.com/aida/ALJJyrA_hM4RwWr49AX24Hd8VQwHbY1LYZj5Q7oeSF5nDTJaixBtIfEp5FTtSkPHdgduyMOOM5kg8CEUNtfmtpb84V4-Q-aMjIidaPSEahlIINiULfX8Gypz3QDeX-YWFcEEiN3OC-3DT9I8dwi4kBXHK48I8qlDcdB5VaUkR_4csqsXzBz9d_8lF4JZ_B0ejpzJUelWeMMMhSKqu7UJJPfbOBhd0RaHAj0PRFR8KNChteQUgr6M_h8ZIqVDxEM',
  secondoSalmone:
    'https://lh3.googleusercontent.com/aida/ALJJyrBYd5_Nq7hycflfuirXML5fS28oMZJ5s7Kd3mZLdd5hlo9G7KkfEzsiXZ6QVKk6DeNrH7y_Z4rjMIDAkoWfw4mXZ4WAvY8hEE6lX8vnGlGNMOU2AE4HnzaQa58rEpxCSEsQARf3psoSrPTImdGjGDfsH5zqtj-yhbQLEzmiikLncP_q8TiU3mRqMpBPdYa6Nfo4UkCDxRDH-RHCMmU9byAowsruPII8yiWRHUeld9GpIay3nliT0hvRg80',
  tradizioneZampone:
    'https://lh3.googleusercontent.com/aida/ALJJyrBYxKStKleGVWNMTNRa0CPgTdKSiN6TLSceuvNE6qxGqkFWeOgbbq-8aWnPn2uFlCkEcf6EVtvLT3S6vdgHO1Ls_FajUeyhlAal2UUsESwOHsT8naMPPFGEeLkmfcq_5Hdf0ksWuohUjmYYZEJ4RzUsprlWx_XArlLpmVR142Egsjhpo_ft01GtcyTWGpaaYUnMhFBxa6SFp5YZAsybHOOD6wxjU_2O3yCVew9lw-exzleCMLl5_XjCSCvssA',
  brindisiPanettone:
    'https://lh3.googleusercontent.com/aida/ALJJyrDxtVNZx7V-wbk8oB-ABRHIYnrXX1__U6VqzaEUyRrgEbr7V8OYVqDVwYePTlYIk6d5jldQhaASg5x46_aA1D7jXKd2A0gQwH4CD0Wzrvj1LYycDdEmQaDMQiDiC7hxK9ewo1fKL4n_gFBMRCO3ZQLnAjgeioezg9ozhGYIsAgx7Ruz5cPoiL11bpL8YidkA76zgK9JWnF-Fc4trYG9jWPu7VaPGW-ahg2IvnzgbaarByLrg1RPetqnO8ulAIY',
  viniPuglia:
    'https://lh3.googleusercontent.com/aida/ALJJyrBZ3u1E-e7YPKSULiJhV8NHtmJt3B52oc6wn6UP44cQ59bY5EwPfLiJmOv6UmJ7Ml-2_tImWpHa57U0x9sMS-HH5GcNmWmDp7gM4lkcphL0Mlrs052E-H-91A8e6uUxsLGz_92rp3ljkD3LJjPubE6p01WL5LenDrqlQa3VTCkY85Lac3cjeOb06h2bEoXJiuNaYK9Ps8DoBk-QZavpxrJpEh211uKAdOsOlPSNl5H4bVjHaQ43U3dMDpXP_cZS',
  mauroAmato:
    'https://lh3.googleusercontent.com/aida/ALJJyrBcsSP3PG0XjKoOV0kdF_HiUU8p9dyh_Xys4KJfj5WG1glk_v1Nv76905De7JLjoqcfTpXPO2gAjJENSS7wHYYlJ-XdoMtY8_UxBpgnkh0oTWroNc5q9IbrusWnauLxmSUbUDTxEC17zpD5ltAB1Tal4SWtZ8SkS4lzpmlE-m8xF6DuoZQqA-dKAJ7BRi_PLWTCnCFmr3lwhBCsZynZtJvnbRlJshWtWK6dom9Yopd9CGn2O4VXjMYAZ4dg',
} as const;

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'apertura',
    badge: '31 Dicembre 2026',
    priceBadge: '€ 50 / persona',
    kicker: 'Percorso Degustazione',
    title: 'Cenone di San Silvestro',
    description:
      "Brindiamo insieme all'arrivo del 2027! Scopri le portate del menù (vini e calice di bollicine per il brindisi non inclusi, ordinabili alla carta).",
    location: "Via Duca D'Aosta 13, Cisternino",
    imageUrl: STAPPO_IMAGES.logoAndOpening,
    imageAlt:
      'Stappo Street Wine & Food a Cisternino, insegna in legno, calice di vino rosso e trulli',
    voiceSummary:
      'Stappo, Street Wine and Food a Cisternino. Cenone di San Silvestro del 31 dicembre 2026 a cinquanta euro a persona: quattro portate più panettone a mezzanotte. I vini ai pasti e il calice di bollicine per il brindisi sono ordinabili alla carta.',
  },
  {
    id: 'antipasto',
    badge: 'Portata 01 · Antipasto',
    kicker: 'Mare & Tradizione',
    title: 'Insalata di mare alla barese',
    description:
      'Insalata di mare alla barese della tradizione, servita con aceto di mele, e accompagnata da una rosa di salmone affumicato con zest di limone e pepe rosa.',
    pairing: "Verdeca Valle d'Itria IGP",
    imageUrl: STAPPO_IMAGES.antipastoMare,
    imageAlt: 'Insalata di mare alla barese con rosa di salmone affumicato',
    voiceSummary:
      "Portata uno, antipasto: insalata di mare alla barese della tradizione servita con aceto di mele e accompagnata da una rosa di salmone affumicato con zest di limone e pepe rosa. Abbinamento consigliato alla carta: Verdeca Valle d'Itria IGP.",
  },
  {
    id: 'primo',
    badge: 'Portata 02 · Primo',
    kicker: 'Pasta Artigianale',
    title: 'Crespelle fatte in casa',
    description:
      'Crespelle fatte in casa farcite con crema di ricotta, gamberi e porcini.',
    pairing: "Minutolo Valle d'Itria IGP",
    imageUrl: STAPPO_IMAGES.primoCrespelle,
    imageAlt:
      'Crespelle fatte in casa con crema di ricotta, gamberi e funghi porcini',
    voiceSummary:
      "Portata due, primo piatto: crespelle fatte in casa farcite con crema di ricotta, gamberi e funghi porcini. Abbinamento consigliato alla carta: Minutolo Valle d'Itria IGP.",
  },
  {
    id: 'secondo',
    badge: 'Portata 03 · Secondo',
    kicker: 'Piatto Principale',
    title: 'Darna di salmone ai pistacchi',
    description:
      'Darna di salmone in crosta di pistacchi su vellutata di piselli con contorno di patata rustica alla curcuma e zafferano.',
    pairing: 'Rosato Negroamaro Salento IGP',
    imageUrl: STAPPO_IMAGES.secondoSalmone,
    imageAlt:
      'Darna di salmone in crosta di pistacchi su vellutata di piselli con contorno di patata rustica alla curcuma e zafferano',
    voiceSummary:
      'Portata tre, secondo piatto: darna di salmone in crosta di pistacchi su vellutata di piselli con contorno di patata rustica alla curcuma e zafferano. Abbinamento consigliato alla carta: Rosato Negroamaro Salento IGP.',
  },
  {
    id: 'zampone',
    badge: 'Portata 04 · A Seguire',
    kicker: 'Portata Calda della Tradizione',
    title: 'Zampone con lenticchie',
    description:
      'Zampone della tradizione servito caldo con lenticchie di buon augurio. Una portata salata dedicata, distinta dal momento del dolce.',
    pairing: 'Primitivo di Manduria DOP',
    imageUrl: STAPPO_IMAGES.tradizioneZampone,
    imageAlt:
      'Zampone della tradizione caldo con lenticchie, servito come portata salata',
    voiceSummary:
      'Portata quattro, a seguire: zampone della tradizione servito caldo con lenticchie di buon augurio, come portata salata distinta dal dolce. Abbinamento consigliato alla carta: Primitivo di Manduria DOP.',
  },
  {
    id: 'panettone',
    badge: 'Panettone incluso',
    badgeVariant: 'secondary',
    kicker: 'Momento Separato · Mezzanotte',
    title: 'Panettone & Bollicine',
    description:
      'Allo scoccare della mezzanotte: fetta di panettone della tradizione inclusa nel menù, da abbinare a un calice di bollicine ordinabile alla carta per il brindisi al 2027.',
    imageUrl: STAPPO_IMAGES.brindisiPanettone,
    imageAlt:
      'Fetta di panettone artigianale con calice di bollicine per il brindisi di mezzanotte',
    isToast: true,
    voiceSummary:
      'Momento di mezzanotte: fetta di panettone della tradizione inclusa nel menù e servita separatamente. Anche il calice di bollicine per il brindisi al 2027 è ordinabile alla carta.',
  },
  {
    id: 'riepilogo',
    badge: 'Vini alla carta',
    kicker: 'Riepilogo Serata',
    title: 'Stappo — 31 Dic',
    description: "Via Duca D'Aosta 13, Cisternino · A persona",
    isSummary: true,
    voiceSummary:
      'Riepilogo del menù di San Silvestro da Stappo: cinquanta euro a persona con panettone finale incluso. I vini ai pasti e il calice di bollicine per il brindisi non sono inclusi e si ordinano alla carta.',
  },
];

export const SUMMARY_COURSE_LINKS = [
  { slideIndex: 1, label: '1. Insalata di mare & salmone', isHighlight: false },
  { slideIndex: 2, label: '2. Crespelle ricotta, gamberi e porcini', isHighlight: false },
  { slideIndex: 3, label: '3. Salmone in crosta di pistacchi', isHighlight: false },
  { slideIndex: 4, label: '4. Zampone con lenticchie (caldo)', isHighlight: false },
  { slideIndex: 5, label: '5. Panettone incluso · Bollicine extra', isHighlight: true },
];

export const BRINDISI_SUMMARY =
  'Dettaglio del brindisi di mezzanotte da Stappo. A mezzanotte serviremo il panettone della tradizione incluso nel menù, separato dalla portata salata di zampone e lenticchie. Sia i vini ai pasti sia il calice di bollicine per il brindisi non sono inclusi nel set menù e si ordinano alla carta.';

export const VINI_SUMMARY =
  "Carta dei vini della Puglia da Stappo. Tutti i vini durante la cena e anche il calice di bollicine per il brindisi finale non sono inclusi nel set menù e si ordinano alla carta tra le bottiglie e i calici disponibili in sala, dal Negroamaro al Primitivo dolce fino ai bianchi della Valle d'Itria.";

export const CONTATTI_SUMMARY =
  "Ringraziamenti finali di Mauro Amato, proprietario di Stappo Street Wine and Food a Cisternino, in via Duca D'Aosta tredici. Da questa pagina puoi prenotare un tavolo su WhatsApp, chiamare, inviare un'email o aprire la posizione su mappa.";

export const MENU_SHARE_TEXT = [
  "Stappo — Street Wine & Food (Via Duca D'Aosta 13, Cisternino)",
  'Cenone di San Silvestro · 31 Dicembre 2026 (€ 50 / persona)',
  '1. Insalata di mare alla barese e rosa di salmone affumicato',
  '2. Crespelle fatte in casa con ricotta, gamberi e porcini',
  '3. Darna di salmone in crosta di pistacchi',
  '4. Zampone con lenticchie (portata calda salata)',
  'Brindisi di Mezzanotte: Panettone incluso · Calice di bollicine extra',
  'Vini e calice del brindisi ordinabili alla carta · Mauro Amato',
].join('\n');
