import { AppLanguage } from '../contexts/LanguageContext';
import { AppScreen, CarouselSlide, STAPPO_IMAGES } from './stappoData';

export interface SummaryCourseLink {
  slideIndex: number;
  label: string;
  isHighlight: boolean;
}

export interface ScreenTranslations {
  navAriaLabel: string;
  navTabs: Record<AppScreen, string>;
  quotaBannerPrefix: string;
  quotaBannerLink: string;
  quotaBannerSuffix: string;
  carousel: {
    progressAria: string;
    slideStepAria: (idx: number, title: string) => string;
    slideGroupAria: (idx: number, total: number) => string;
    sectionAria: string;
    dotsAria: string;
    dotAria: (idx: number) => string;
    micOnAria: string;
    micOffAria: string;
    voiceOnAria: string;
    voiceOffAria: string;
    voiceLoadingAria: string;
    autoplayPauseAria: string;
    autoplayPlayAria: string;
    listenPrompt: string;
    slides: CarouselSlide[];
    summaryLinks: SummaryCourseLink[];
    perPerson: string;
    pairingPrefix: string;
    toastIncludedLink: string;
    toastOpenAria: string;
    summaryFooterNote: string;
    contactsCta: string;
    replayCta: string;
    prevSlideAria: string;
    nextCta: string;
    restartCta: string;
    cmdNext: string;
    cmdPrev: string;
    cmdStart: string;
    cmdCourse1: string;
    cmdCourse2: string;
    cmdCourse3: string;
    cmdCourse4: string;
    cmdToast: string;
    cmdPanettone: string;
    cmdWines: string;
    cmdContacts: string;
    cmdSummary: string;
    cmdRead: string;
    cmdStop: string;
  };
  brindisi: {
    summary: string;
    listenPrompt: string;
    backAria: string;
    headerKicker: string;
    headerTitle: string;
    micOnAria: string;
    micOffAria: string;
    voiceOnAria: string;
    voiceOffAria: string;
    imageAlt: string;
    badgeIncluded: string;
    momentLabel: string;
    title: string;
    description: string;
    sparklingTitle: string;
    sparklingDesc: string;
    panettoneTitle: string;
    panettoneDesc: string;
    winesTitle: string;
    winesDesc: string;
    celebrateBtn: string;
    celebratingBtn: string;
    addressFooter: string;
    cmdBack: string;
    cmdWines: string;
    cmdContacts: string;
    cmdCelebrate: string;
    cmdRead: string;
    cmdStop: string;
  };
  vini: {
    summary: string;
    listenPrompt: string;
    backAria: string;
    headerKicker: string;
    headerTitle: string;
    statusBadge: string;
    micOnAria: string;
    micOffAria: string;
    voiceOnAria: string;
    voiceOffAria: string;
    imageAlt: string;
    selectionBadge: string;
    infoKicker: string;
    title: string;
    description: string;
    redTitle: string;
    redDesc: string;
    whiteTitle: string;
    whiteDesc: string;
    toastTitle: string;
    toastDesc: string;
    backToMenuBtn: string;
    footerNote: string;
    cmdBack: string;
    cmdToast: string;
    cmdContacts: string;
    cmdRead: string;
    cmdStop: string;
  };
  contatti: {
    summary: string;
    shareTitle: string;
    shareText: string;
    listenPrompt: string;
    backAria: string;
    headerKicker: string;
    headerTitle: string;
    micOnAria: string;
    micOffAria: string;
    voiceOnAria: string;
    voiceOffAria: string;
    imageAlt: string;
    thankBadge: string;
    ownerRole: string;
    title: string;
    description: string;
    whatsappBtn: string;
    whatsappMessage: string;
    callBtn: string;
    emailBtn: string;
    emailSubject: string;
    facebookBtn: string;
    mapTitle: string;
    mapExpand: string;
    workspaceBtn: string;
    shareBtn: string;
    backToMenuBtn: string;
    sharedToast: string;
    copiedToast: string;
    shareFallbackToast: string;
    cmdBack: string;
    cmdToast: string;
    cmdWines: string;
    cmdShare: string;
    cmdRead: string;
    cmdStop: string;
  };
  mapScreen: {
    backAria: string;
    headerKicker: string;
    headerTitle: string;
    civicBadge: string;
    kicker: string;
    title: string;
    description: string;
    contactsCta: string;
  };
  mapPanel: {
    loadingPlace: string;
    notFoundError: string;
    loadError: string;
    noRouteError: string;
    routeError: string;
    geoUnsupported: string;
    geoDenied: string;
    myLocationLabel: string;
    fallbackStep: string;
    modeWalking: string;
    modeDriving: string;
    directionsFileHeader: string;
    directionsSubtitle: string;
    destinationLabel: string;
    addressLabel: string;
    navigatorLinkLabel: string;
    originLabel: string;
    modeLabel: string;
    distanceLabel: string;
    etaLabel: string;
    stepsHeader: string;
    directionsHint: string;
    downloadedFeedback: string;
    computeHeader: string;
    carBtn: string;
    walkBtn: string;
    locatingBtn: string;
    useLocationBtn: string;
    computingRoute: string;
    fromPrefix: string;
    viewSteps: (count: number) => string;
    downloadBtn: string;
    openNavigatorBtn: string;
    unconfiguredText: string;
    originDefaultLabel: string;
    autocompletePlaceholder: string;
  };
  workspace: {
    headerKicker: string;
    headerTitle: string;
    logoutBtn: string;
    checkingAuth: string;
    authKicker: string;
    authTitle: string;
    authDesc: string;
    gmailFeatureTitle: string;
    gmailFeatureDesc: string;
    formsFeatureTitle: string;
    formsFeatureDesc: string;
    signingInBtn: string;
    signInBtn: string;
    authPopupError: string;
    authSuccess: string;
    sessionExpired: string;
    connectedAccount: string;
    defaultAccountName: string;
    tabGmail: string;
    tabForms: string;
    closeNoticeAria: string;
    closeErrorAria: string;
    gmailTitle: string;
    writeEmailBtn: string;
    closeComposerBtn: string;
    toLabel: string;
    toPlaceholder: string;
    subjectLabel: string;
    defaultSubject: string;
    bodyLabel: string;
    defaultBody: string;
    insertMenuBtn: string;
    insertMenuPrefix: string;
    sendEmailBtn: string;
    searchPlaceholder: string;
    searchAria: string;
    refreshGmailAria: string;
    noMessagesTitle: string;
    noMessagesSearch: string;
    noMessagesEmpty: string;
    replyBtn: string;
    trashBtn: string;
    fillFieldsError: string;
    confirmSendTitle: string;
    confirmSendDesc: string;
    confirmToPrefix: string;
    confirmSubjectPrefix: string;
    confirmSendBtn: string;
    emailSentStatus: (to: string) => string;
    confirmTrashTitle: string;
    confirmTrashDesc: string;
    confirmFromPrefix: string;
    confirmTrashBtn: string;
    trashedStatus: string;
    newFormKicker: string;
    createFormTitle: string;
    defaultFormTitle: string;
    formTitlePlaceholder: string;
    formTitleAria: string;
    includeQuestionsLabel: string;
    createFormBtn: string;
    confirmCreateFormTitle: string;
    confirmCreateFormDesc: string;
    confirmFormTitlePrefix: string;
    confirmFormFieldsYes: string;
    confirmFormFieldsNo: string;
    confirmCreateFormBtn: string;
    formCreatedStatus: (title: string) => string;
    yourFormsTitle: string;
    refreshFormsAria: string;
    pasteFormIdPlaceholder: string;
    formIdAria: string;
    openFormBtn: string;
    noFormsFound: string;
    loadingFormDetail: string;
    selectedFormKicker: string;
    openPublicFormBtn: string;
    questionsCount: (count: number) => string;
    noQuestions: string;
    requiredBadge: string;
    responsesCount: (count: number) => string;
    refreshResponsesBtn: string;
    noResponses: string;
    guestLabel: string;
    loadGmailError: string;
    loadFormsError: string;
    loadFormDetailError: string;
    opFailedError: string;
    modalCancel: string;
    modalSending: string;
    localeCode: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, ScreenTranslations> = {
  it: {
    navAriaLabel: 'Sezioni Stappo San Silvestro',
    navTabs: {
      carosello: 'Menù',
      brindisi: 'Brindisi',
      vini: 'Vini',
      mappa: 'Mappa',
      contatti: 'Contatti',
      workspace: 'Gmail',
    },
    quotaBannerPrefix:
      'Limite quota Google Maps Platform raggiunto. Se sei il proprietario dell’app, visita il ',
    quotaBannerLink: 'sito sviluppatori Maps',
    quotaBannerSuffix: ' per aggiornare il tuo account.',
    carousel: {
      progressAria: 'Avanzamento presentazione',
      slideStepAria: (idx, title) => `Vai alla scheda ${idx + 1}: ${title}`,
      slideGroupAria: (idx, total) => `${idx + 1} di ${total}`,
      sectionAria: 'Percorso degustazione Cenone di San Silvestro',
      dotsAria: 'Indicatori schede',
      dotAria: (idx) => `Scheda ${idx + 1}`,
      micOnAria: 'Disattiva comandi vocali',
      micOffAria: 'Attiva comandi vocali (avanti, indietro, brindisi)',
      voiceOnAria: 'Disattiva sintesi vocale della pagina',
      voiceOffAria: 'Ascolta la pagina con voce naturale',
      voiceLoadingAria: 'Generazione voce naturale in corso',
      autoplayPauseAria: 'Metti in pausa scorrimento automatico',
      autoplayPlayAria: 'Riprendi scorrimento automatico',
      listenPrompt: 'Ascolto: "avanti", "indietro", "brindisi"',
      perPerson: '€ 65',
      pairingPrefix: 'Alla carta (extra):',
      toastIncludedLink: 'Calice del brindisi incluso nel menù',
      toastOpenAria: 'Apri dettaglio brindisi e panettone',
      summaryFooterNote:
        'Vini alla carta · Calice di bollicine finale offerto · @stappo',
      contactsCta: 'Ringraziamenti e Contatti',
      replayCta: "Rivedi dall'inizio",
      prevSlideAria: 'Scheda precedente',
      nextCta: 'Avanti',
      restartCta: 'Inizio',
      cmdNext: 'Comando: Avanti',
      cmdPrev: 'Comando: Indietro',
      cmdStart: 'Comando: Inizio',
      cmdCourse1: 'Comando: Antipasto',
      cmdCourse2: 'Comando: Primo',
      cmdCourse3: 'Comando: Secondo',
      cmdCourse4: 'Comando: Zampone',
      cmdToast: 'Comando: Brindisi',
      cmdPanettone: 'Comando: Panettone',
      cmdWines: 'Comando: Carta dei vini',
      cmdContacts: 'Comando: Contatti',
      cmdSummary: 'Comando: Riepilogo',
      cmdRead: 'Comando: Leggi',
      cmdStop: 'Comando: Stop',
      slides: [
        {
          id: 'apertura',
          badge: '31 Dicembre 2026',
          priceBadge: '€ 65 / persona',
          kicker: 'Percorso Degustazione',
          title: 'Cenone di San Silvestro',
          description:
            "Brindiamo insieme all'arrivo del 2027! Scopri le portate del menù (vini a scelta alla carta; calice di bollicine finale incluso).",
          location: "Via Duca D'Aosta 13, Cisternino",
          imageUrl: STAPPO_IMAGES.logoAndOpening,
          imageAlt:
            'Stappo Street Wine & Food a Cisternino, insegna in legno, calice di vino rosso e trulli',
          voiceSummary:
            'Benvenuti da Stappo, Street Wine and Food a Cisternino. Ecco il Cenone di San Silvestro del 31 dicembre 2026 a sessantacinque euro a persona: quattro portate gourmet più il brindisi finale di mezzanotte incluso.',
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
            "Prima portata, antipasto: insalata di mare alla barese della tradizione, servita con aceto di mele e accompagnata da una rosa di salmone affumicato con zest di limone e pepe rosa. Abbinamento consigliato alla carta: Verdeca Valle d'Itria IGP.",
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
            "Seconda portata, primo piatto: crespelle fatte in casa farcite con crema di ricotta, gamberi e funghi porcini. Abbinamento consigliato alla carta: Minutolo Valle d'Itria IGP.",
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
            'Terza portata, secondo piatto: darna di salmone in crosta di pistacchi su vellutata di piselli, con contorno di patata rustica alla curcuma e zafferano. Abbinamento consigliato alla carta: Rosato Negroamaro Salento IGP.',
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
            'Quarta portata, a seguire: zampone della tradizione servito caldo con lenticchie di buon augurio, come portata salata distinta dal momento del dolce. Abbinamento consigliato alla carta: Primitivo di Manduria DOP.',
        },
        {
          id: 'panettone',
          badge: 'Incluso nel menù',
          badgeVariant: 'secondary',
          kicker: 'Momento Separato · Mezzanotte',
          title: 'Panettone & Bollicine',
          description:
            'Allo scoccare della mezzanotte: fetta di panettone della tradizione accompagnata dal calice di bollicine per il brindisi al 2027.',
          imageUrl: STAPPO_IMAGES.brindisiPanettone,
          imageAlt:
            'Fetta di panettone artigianale con calice di bollicine per il brindisi di mezzanotte',
          isToast: true,
          voiceSummary:
            'Brindisi di mezzanotte: fetta di panettone della tradizione servita separatamente con un calice di bollicine offerto e incluso nel menù per salutare il duemilaventisette.',
        },
        {
          id: 'riepilogo',
          badge: 'Vini alla carta',
          kicker: 'Riepilogo Serata',
          title: 'Stappo — 31 Dic',
          description: "Via Duca D'Aosta 13, Cisternino · A persona",
          isSummary: true,
          voiceSummary:
            'Riepilogo del menù di San Silvestro da Stappo: sessantacinque euro a persona con brindisi finale incluso. I vini ai pasti sono ordinabili alla carta.',
        },
      ],
      summaryLinks: [
        { slideIndex: 1, label: '1. Insalata di mare & salmone', isHighlight: false },
        { slideIndex: 2, label: '2. Crespelle ricotta, gamberi e porcini', isHighlight: false },
        { slideIndex: 3, label: '3. Salmone in crosta di pistacchi', isHighlight: false },
        { slideIndex: 4, label: '4. Zampone con lenticchie (caldo)', isHighlight: false },
        { slideIndex: 5, label: '5. Panettone & Bollicine (offerto)', isHighlight: true },
      ],
    },
    brindisi: {
      summary:
        'Dettaglio del brindisi di mezzanotte da Stappo. A mezzanotte serviremo il panettone della tradizione accompagnato da un calice di bollicine offerto e incluso nel menù, separato dalla portata salata di zampone e lenticchie. I vini ai pasti restano ordinabili alla carta.',
      listenPrompt: 'Ascolto: "indietro", "brindisi", "vini"',
      backAria: 'Torna al carosello del menù',
      headerKicker: 'Stappo · San Silvestro',
      headerTitle: 'Brindisi di Mezzanotte',
      micOnAria: 'Disattiva comandi vocali',
      micOffAria: 'Attiva comandi vocali (indietro, brindisi, vini)',
      voiceOnAria: 'Ferma sintesi vocale della pagina',
      voiceOffAria: 'Ascolta sintesi vocale della pagina',
      imageAlt:
        'Fetta di panettone artigianale servita con calice di bollicine per il brindisi al 2027',
      badgeIncluded: 'Incluso nel menù',
      momentLabel: 'Momento Separato · 31 Dicembre 2026',
      title: 'Panettone & Calice di Bollicine',
      description:
        "Un momento dedicato allo scoccare della mezzanotte, servito separatamente dalla portata calda salata di zampone e lenticchie, per brindare insieme all'arrivo del 2027.",
      sparklingTitle: 'Calice di bollicine offerto',
      sparklingDesc: 'Incluso nel menù per il brindisi finale',
      panettoneTitle: 'Panettone della tradizione',
      panettoneDesc: 'Servito separatamente come chiusura dolce',
      winesTitle: 'Vini ai pasti alla carta',
      winesDesc: 'Scegli liberamente dalla carta dei vini (extra)',
      celebrateBtn: 'Brindiamo al 2027',
      celebratingBtn: 'Buon 2027 da Stappo!',
      addressFooter: "Stappo — Via Duca D'Aosta 13, Cisternino",
      cmdBack: 'Comando: Torna al menù',
      cmdWines: 'Comando: Carta dei vini',
      cmdContacts: 'Comando: Contatti',
      cmdCelebrate: 'Comando: Brindiamo!',
      cmdRead: 'Comando: Leggi',
      cmdStop: 'Comando: Stop',
    },
    vini: {
      summary:
        "Carta dei vini della Puglia da Stappo. I vini durante la cena non sono inclusi nel menù e si ordinano alla carta tra le bottiglie e i calici disponibili in sala, dal Negroamaro al Primitivo dolce fino ai bianchi della Valle d'Itria. Il calice di bollicine per il brindisi con il panettone è invece offerto.",
      listenPrompt: 'Ascolto: "indietro", "brindisi"',
      backAria: 'Torna al carosello del menù',
      headerKicker: 'Stappo · Cantina',
      headerTitle: 'Vini della Puglia',
      statusBadge: 'Alla carta',
      micOnAria: 'Disattiva comandi vocali',
      micOffAria: 'Attiva comandi vocali (indietro, brindisi)',
      voiceOnAria: 'Ferma sintesi vocale della pagina',
      voiceOffAria: 'Ascolta sintesi vocale della pagina',
      imageAlt:
        'Bottiglie e calici di vini pugliesi nella cantina di Stappo a Cisternino',
      selectionBadge: 'Selezione della serata',
      infoKicker: 'Nota Informativa',
      title: 'Vini ordinabili alla carta',
      description:
        'I vini durante la cena non sono inclusi nel menù: potrai scegliere liberamente alla carta tra le bottiglie e i calici disponibili la sera del 31 Dicembre, selezionati tra le migliori espressioni della tradizione pugliese.',
      redTitle: 'Dal Negroamaro al Primitivo',
      redDesc:
        'Rossi strutturati, rosati salentini e Primitivo dolce della tradizione',
      whiteTitle: "Bianchi della Valle d'Itria",
      whiteDesc:
        'Referenze autoctone scelte in sala per accompagnare i piatti di mare',
      toastTitle: 'Brindisi finale incluso',
      toastDesc:
        'Il calice di bollicine per il brindisi con il panettone è offerto nel menù',
      backToMenuBtn: 'Torna al carosello del menù',
      footerNote: 'Stappo — Chiedi allo staff la disponibilità in sala',
      cmdBack: 'Comando: Torna al menù',
      cmdToast: 'Comando: Brindisi',
      cmdContacts: 'Comando: Contatti',
      cmdRead: 'Comando: Leggi',
      cmdStop: 'Comando: Stop',
    },
    contatti: {
      summary:
        "Ringraziamenti finali di Mauro Amato, proprietario di Stappo Street Wine and Food a Cisternino, in via Duca D'Aosta tredici. Da questa pagina puoi prenotare un tavolo su WhatsApp, chiamare, inviare un'email o aprire le indicazioni su Google Maps.",
      shareTitle: 'Stappo — Cenone di San Silvestro 2027',
      shareText: [
        "Stappo — Street Wine & Food (Via Duca D'Aosta 13, Cisternino)",
        'Cenone di San Silvestro · 31 Dicembre 2026 (€ 65 / persona)',
        '1. Insalata di mare alla barese e rosa di salmone affumicato',
        '2. Crespelle fatte in casa con ricotta, gamberi e porcini',
        '3. Darna di salmone in crosta di pistacchi con patata rustica alla curcuma e zafferano',
        '4. Zampone con lenticchie (portata calda salata)',
        'Brindisi di Mezzanotte: Panettone & Calice di bollicine (incluso nel menù)',
        'Vini ai pasti ordinabili alla carta · Mauro Amato',
      ].join('\n'),
      listenPrompt: 'Ascolto: "indietro", "brindisi", "vini"',
      backAria: 'Torna al carosello del menù',
      headerKicker: 'Stappo · Cisternino',
      headerTitle: 'Mauro Amato',
      micOnAria: 'Disattiva comandi vocali',
      micOffAria: 'Attiva comandi vocali (indietro, brindisi, vini)',
      voiceOnAria: 'Ferma sintesi vocale della pagina',
      voiceOffAria: 'Ascolta sintesi vocale della pagina',
      imageAlt:
        'Mauro Amato, proprietario di Stappo Street Wine & Food davanti al locale al civico 13 di Cisternino',
      thankBadge: 'Grazie di cuore',
      ownerRole: 'Proprietario · Stappo',
      title: 'Vi aspettiamo da Stappo',
      description:
        "Un grazie speciale da Mauro Amato per aver scoperto il nostro Cenone di San Silvestro. Prenota il tuo tavolo per festeggiare l'arrivo del 2027 o per una serata tra cucina e vini pugliesi a Cisternino.",
      whatsappBtn: 'Prenota su WhatsApp',
      whatsappMessage: 'Ciao Mauro, vorrei prenotare un tavolo da Stappo!',
      callBtn: 'Chiama',
      emailBtn: 'Invia Email',
      emailSubject: 'Prenotazione Stappo San Silvestro',
      facebookBtn: 'Seguici su Facebook',
      mapTitle: 'Dove mangiare da Stappo',
      mapExpand: 'Espandi',
      workspaceBtn: 'Gestisci con Gmail & Google Forms',
      shareBtn: 'Salva o condividi il menù',
      backToMenuBtn: 'Torna al carosello del menù',
      sharedToast: 'Menù condiviso!',
      copiedToast: 'Menù copiato negli appunti!',
      shareFallbackToast: 'Menù pronto per la condivisione',
      cmdBack: 'Comando: Torna al menù',
      cmdToast: 'Comando: Brindisi',
      cmdWines: 'Comando: Carta dei vini',
      cmdShare: 'Comando: Salva il menù',
      cmdRead: 'Comando: Leggi',
      cmdStop: 'Comando: Stop',
    },
    mapScreen: {
      backAria: 'Torna al carosello del menù',
      headerKicker: 'Stappo · Cisternino',
      headerTitle: 'Come Raggiungerci',
      civicBadge: 'Civico 13',
      kicker: 'Google Maps · Navigazione',
      title: 'Raggiungi Stappo a Cisternino',
      description:
        "Cerca la tua partenza o usa la tua posizione per calcolare il percorso verso Via Duca D'Aosta 13, scaricare le indicazioni o aprire subito il navigatore.",
      contactsCta: 'Vai a Ringraziamenti e Contatti',
    },
    mapPanel: {
      loadingPlace: 'Ricerca Stappo su Google Maps...',
      notFoundError: 'Posizione del locale non trovata al momento.',
      loadError:
        'Impossibile caricare la posizione su Google Maps. Controlla la connessione o riprova.',
      noRouteError: 'Nessun percorso trovato per il punto di partenza scelto.',
      routeError: 'Impossibile calcolare il percorso in questo momento.',
      geoUnsupported: 'Geolocalizzazione non supportata su questo dispositivo.',
      geoDenied:
        'Permesso posizione negato. Cerca un indirizzo di partenza qui sopra.',
      myLocationLabel: 'La mia posizione attuale',
      fallbackStep: 'Prosegui lungo il percorso',
      modeWalking: 'A piedi',
      modeDriving: 'In auto',
      directionsFileHeader: 'STAPPO — STREET WINE & FOOD',
      directionsSubtitle: 'Cenone di San Silvestro 2027 · 31 Dicembre 2026',
      destinationLabel: 'Destinazione',
      addressLabel: 'Indirizzo',
      navigatorLinkLabel: 'Link navigatore',
      originLabel: 'Partenza',
      modeLabel: 'Modalità',
      distanceLabel: 'Distanza',
      etaLabel: 'Tempo stimato',
      stepsHeader: 'INDICAZIONI STRADALI:',
      directionsHint:
        'Suggerimento: apri il link del navigatore qui sopra per avviare le indicazioni GPS passo-passo verso Stappo.',
      downloadedFeedback: 'Indicazioni scaricate!',
      computeHeader: 'Calcola percorso per Stappo',
      carBtn: 'Auto',
      walkBtn: 'Piedi',
      locatingBtn: 'Rilevamento posizione...',
      useLocationBtn: 'Usa la mia posizione attuale',
      computingRoute: 'Calcolo indicazioni stradali...',
      fromPrefix: 'Da:',
      viewSteps: (count) => `Vedi indicazioni passo-passo (${count})`,
      downloadBtn: 'Scarica info',
      openNavigatorBtn: 'Apri navigatore',
      unconfiguredText:
        'Mappa interattiva non configurata. Puoi comunque aprire le indicazioni su Google Maps.',
      originDefaultLabel: 'Punto di partenza',
      autocompletePlaceholder: 'Cerca indirizzo di partenza...',
    },
    workspace: {
      headerKicker: 'Stappo · Google Workspace',
      headerTitle: 'Gmail & Google Forms',
      logoutBtn: 'Disconnetti',
      checkingAuth: 'Verifica sessione Google in corso...',
      authKicker: 'Connessione Sicura',
      authTitle: 'Collega Gmail e Google Forms',
      authDesc:
        'Accedi con il tuo account Google per leggere e inviare email di prenotazione tramite Gmail e creare o consultare i moduli di registrazione su Google Forms.',
      gmailFeatureTitle: 'Gmail in tempo reale',
      gmailFeatureDesc:
        'Consulta le email recenti e invia conferme del Cenone 2027 previa conferma esplicita.',
      formsFeatureTitle: 'Moduli & Risposte Google Forms',
      formsFeatureDesc:
        'Crea un modulo prenotazioni per il Cenone e visualizza le risposte raccolte.',
      signingInBtn: 'Accesso in corso...',
      signInBtn: 'Accedi con Google',
      authPopupError:
        'Accesso annullato o bloccato. Consenti i popup per collegare il tuo account Google.',
      authSuccess: 'Accesso Google completato.',
      sessionExpired:
        'La sessione Google è scaduta. Accedi nuovamente per continuare.',
      connectedAccount: 'Account Collegato',
      defaultAccountName: 'Account Google',
      tabGmail: 'Gmail',
      tabForms: 'Google Forms',
      closeNoticeAria: 'Chiudi avviso',
      closeErrorAria: 'Chiudi errore',
      gmailTitle: 'Posta & Prenotazioni',
      writeEmailBtn: 'Scrivi Email',
      closeComposerBtn: 'Chiudi',
      toLabel: 'Destinatario',
      toPlaceholder: 'es. ospite@esempio.it',
      subjectLabel: 'Oggetto',
      defaultSubject: 'Prenotazione Cenone San Silvestro 2027 — Stappo',
      bodyLabel: 'Messaggio',
      defaultBody:
        'Ciao Mauro,\n\nvorrei prenotare un tavolo per il Cenone di San Silvestro 2027 da Stappo.\nNumero di ospiti: 2\nOrario indicativo: 20:30\n\nGrazie!',
      insertMenuBtn: 'Inserisci menù Cenone',
      insertMenuPrefix:
        'Ecco il riepilogo del Cenone di San Silvestro 2027 da Stappo:',
      sendEmailBtn: 'Invia tramite Gmail',
      searchPlaceholder: 'Cerca in Gmail (es. Stappo, Cenone)...',
      searchAria: 'Cerca messaggi in Gmail',
      refreshGmailAria: 'Aggiorna posta Gmail',
      noMessagesTitle: 'Nessun messaggio trovato',
      noMessagesSearch: 'Prova con un termine di ricerca diverso.',
      noMessagesEmpty:
        'La casella Gmail non contiene messaggi recenti corrispondenti.',
      replyBtn: 'Rispondi',
      trashBtn: 'Cestina',
      fillFieldsError:
        'Compila destinatario, oggetto e messaggio prima di inviare.',
      confirmSendTitle: 'Inviare email tramite Gmail?',
      confirmSendDesc:
        'Stai per inviare un messaggio reale dal tuo account Gmail collegato.',
      confirmToPrefix: 'A:',
      confirmSubjectPrefix: 'Oggetto:',
      confirmSendBtn: 'Invia Email',
      emailSentStatus: (to) => `Email inviata con successo a ${to}.`,
      confirmTrashTitle: 'Spostare il messaggio nel cestino?',
      confirmTrashDesc:
        'Il messaggio verrà spostato nel cestino del tuo account Gmail.',
      confirmFromPrefix: 'Da:',
      confirmTrashBtn: 'Sposta nel cestino',
      trashedStatus: 'Messaggio spostato nel cestino Gmail.',
      newFormKicker: 'Nuovo Modulo Prenotazioni',
      createFormTitle: 'Crea Google Form Cenone 2027',
      defaultFormTitle: 'Stappo — Prenotazione Cenone 2027',
      formTitlePlaceholder: 'Titolo del modulo Google...',
      formTitleAria: 'Titolo del nuovo modulo Google',
      includeQuestionsLabel:
        'Includi domande pronte (Nome, Ospiti, Recapito, Allergie/Vini)',
      createFormBtn: 'Crea Modulo su Google Forms',
      confirmCreateFormTitle: 'Creare un nuovo Google Form?',
      confirmCreateFormDesc:
        'Verrà creato un nuovo modulo nel tuo Google Drive per raccogliere le prenotazioni del Cenone.',
      confirmFormTitlePrefix: 'Titolo:',
      confirmFormFieldsYes:
        'Campi inclusi: Nome e Cognome, Numero ospiti, Recapito, Allergie/Vini',
      confirmFormFieldsNo: 'Modulo vuoto senza campi precompilati',
      confirmCreateFormBtn: 'Crea Modulo',
      formCreatedStatus: (title) => `Modulo "${title}" creato su Google Forms.`,
      yourFormsTitle: 'I tuoi Moduli Google',
      refreshFormsAria: 'Aggiorna elenco moduli',
      pasteFormIdPlaceholder: 'Oppure incolla un ID modulo Google...',
      formIdAria: 'ID modulo Google',
      openFormBtn: 'Apri',
      noFormsFound:
        'Nessun modulo Google trovato nel tuo Drive. Crea il primo modulo qui sopra.',
      loadingFormDetail: 'Caricamento domande e risposte...',
      selectedFormKicker: 'Modulo Selezionato',
      openPublicFormBtn: 'Apri Modulo Pubblico',
      questionsCount: (count) => `Domande (${count})`,
      noQuestions: 'Questo modulo non contiene ancora domande.',
      requiredBadge: 'Obbligatorio',
      responsesCount: (count) => `Risposte Ricevute (${count})`,
      refreshResponsesBtn: 'Aggiorna risposte',
      noResponses:
        'Nessuna risposta ricevuta al momento. Condividi il link pubblico del modulo con gli ospiti!',
      guestLabel: 'Ospite',
      loadGmailError: 'Impossibile caricare i messaggi Gmail.',
      loadFormsError: 'Impossibile caricare i moduli Google.',
      loadFormDetailError: 'Impossibile aprire il modulo Google.',
      opFailedError: 'Operazione non riuscita.',
      modalCancel: 'Annulla',
      modalSending: 'Invio in corso...',
      localeCode: 'it-IT',
    },
  },

  en: {
    navAriaLabel: "Stappo New Year's Eve sections",
    navTabs: {
      carosello: 'Menu',
      brindisi: 'Toast',
      vini: 'Wines',
      mappa: 'Map',
      contatti: 'Contacts',
      workspace: 'Gmail',
    },
    quotaBannerPrefix:
      'Google Maps Platform quota limit reached. If you are the app owner, visit the ',
    quotaBannerLink: 'Maps developer site',
    quotaBannerSuffix: ' for instructions to update your account.',
    carousel: {
      progressAria: 'Menu presentation progress',
      slideStepAria: (idx, title) => `Go to slide ${idx + 1}: ${title}`,
      slideGroupAria: (idx, total) => `${idx + 1} of ${total}`,
      sectionAria: "New Year's Eve Tasting Menu",
      dotsAria: 'Slide indicators',
      dotAria: (idx) => `Slide ${idx + 1}`,
      micOnAria: 'Disable voice commands',
      micOffAria: 'Enable voice commands (next, back, toast)',
      voiceOnAria: 'Stop page voice narration',
      voiceOffAria: 'Listen to this page with natural voice',
      voiceLoadingAria: 'Generating natural voice audio',
      autoplayPauseAria: 'Pause autoplay',
      autoplayPlayAria: 'Resume autoplay',
      listenPrompt: 'Listening: "next", "back", "toast"',
      perPerson: '€ 65',
      pairingPrefix: 'À la carte pairing:',
      toastIncludedLink: 'Midnight sparkling glass included in the menu',
      toastOpenAria: 'Open midnight toast & panettone details',
      summaryFooterNote:
        'Wines à la carte · Midnight sparkling glass included · @stappo',
      contactsCta: 'Thank You & Contacts',
      replayCta: 'Watch from the beginning',
      prevSlideAria: 'Previous slide',
      nextCta: 'Next',
      restartCta: 'Start',
      cmdNext: 'Command: Next',
      cmdPrev: 'Command: Back',
      cmdStart: 'Command: Start',
      cmdCourse1: 'Command: Starter',
      cmdCourse2: 'Command: First course',
      cmdCourse3: 'Command: Main course',
      cmdCourse4: 'Command: Zampone',
      cmdToast: 'Command: Midnight Toast',
      cmdPanettone: 'Command: Panettone',
      cmdWines: 'Command: Wine list',
      cmdContacts: 'Command: Contacts',
      cmdSummary: 'Command: Summary',
      cmdRead: 'Command: Read aloud',
      cmdStop: 'Command: Stop',
      slides: [
        {
          id: 'apertura',
          badge: 'December 31, 2026',
          priceBadge: '€ 65 / guest',
          kicker: 'Tasting Menu',
          title: "New Year's Eve Gala Dinner",
          description:
            "Let's toast together to 2027! Explore the four-course menu (wines ordered à la carte; midnight sparkling glass included).",
          location: "Via Duca D'Aosta 13, Cisternino",
          imageUrl: STAPPO_IMAGES.logoAndOpening,
          imageAlt:
            'Stappo Street Wine & Food in Cisternino with wooden sign, red wine glass and trulli',
          voiceSummary:
            "Welcome to Stappo, Street Wine and Food in Cisternino. Celebrate New Year's Eve on December thirty-first, 2026 at sixty-five euros per guest: four gourmet courses plus the complimentary midnight sparkling toast.",
        },
        {
          id: 'antipasto',
          badge: 'Course 01 · Starter',
          kicker: 'Sea & Tradition',
          title: 'Bari-Style Seafood Salad',
          description:
            'Traditional Bari-style seafood salad dressed with apple cider vinegar, served alongside a smoked salmon rose with lemon zest and pink peppercorns.',
          pairing: "Verdeca Valle d'Itria IGP",
          imageUrl: STAPPO_IMAGES.antipastoMare,
          imageAlt: 'Bari-style seafood salad with smoked salmon rose',
          voiceSummary:
            "Course one, starter: traditional Bari-style seafood salad dressed with apple cider vinegar, accompanied by a smoked salmon rose with lemon zest and pink peppercorns. Suggested à la carte wine: Verdeca Valle d'Itria IGP.",
        },
        {
          id: 'primo',
          badge: 'Course 02 · First Course',
          kicker: 'Artisanal Pasta',
          title: 'Homemade Savory Crêpes',
          description:
            'Homemade crespelle crêpes filled with silky ricotta cream, sweet prawns, and porcini mushrooms.',
          pairing: "Minutolo Valle d'Itria IGP",
          imageUrl: STAPPO_IMAGES.primoCrespelle,
          imageAlt:
            'Homemade crêpes filled with ricotta cream, prawns and porcini mushrooms',
          voiceSummary:
            "Course two, first course: homemade crespelle crêpes stuffed with whipped ricotta cream, prawns, and porcini mushrooms. Suggested à la carte wine: Minutolo Valle d'Itria IGP.",
        },
        {
          id: 'secondo',
          badge: 'Course 03 · Main Course',
          kicker: 'Main Dish',
          title: 'Pistachio-Crusted Salmon Steak',
          description:
            'Pistachio-crusted salmon steak on sweet green pea velouté, served with rustic turmeric and saffron roasted potatoes.',
          pairing: 'Rosato Negroamaro Salento IGP',
          imageUrl: STAPPO_IMAGES.secondoSalmone,
          imageAlt:
            'Pistachio-crusted salmon steak on pea velouté with rustic turmeric and saffron potatoes',
          voiceSummary:
            'Course three, main course: pistachio-crusted salmon steak resting on a silky pea velouté, paired with rustic potatoes seasoned with turmeric and saffron. Suggested à la carte wine: Rosato Negroamaro Salento IGP.',
        },
        {
          id: 'zampone',
          badge: 'Course 04 · Traditional Dish',
          kicker: 'Warm New Year Tradition',
          title: 'Zampone with Lentils',
          description:
            'Traditional warm spiced pork zampone served with good-luck lentils. A dedicated savory course, separate from dessert.',
          pairing: 'Primitivo di Manduria DOP',
          imageUrl: STAPPO_IMAGES.tradizioneZampone,
          imageAlt:
            'Warm traditional zampone with lentils served as a savory course',
          voiceSummary:
            'Course four, traditional dish: warm classic zampone served with lucky lentils, presented as a dedicated savory course distinct from dessert. Suggested à la carte wine: Primitivo di Manduria DOP.',
        },
        {
          id: 'panettone',
          badge: 'Included in menu',
          badgeVariant: 'secondary',
          kicker: 'Separate Moment · Midnight',
          title: 'Panettone & Sparkling Wine',
          description:
            'At the stroke of midnight: a slice of traditional artisanal panettone paired with a complimentary glass of sparkling wine to welcome 2027.',
          imageUrl: STAPPO_IMAGES.brindisiPanettone,
          imageAlt:
            'Slice of artisanal panettone with a glass of sparkling wine for the midnight toast',
          isToast: true,
          voiceSummary:
            'Midnight toast: a slice of traditional artisanal panettone served separately with a complimentary glass of sparkling wine included in the menu to welcome 2027.',
        },
        {
          id: 'riepilogo',
          badge: 'Wines à la carte',
          kicker: 'Evening Summary',
          title: 'Stappo — Dec 31',
          description: "Via Duca D'Aosta 13, Cisternino · Per guest",
          isSummary: true,
          voiceSummary:
            "Summary of Stappo's New Year's Eve dinner: sixty-five euros per guest including the midnight sparkling toast. Dinner wines are ordered à la carte.",
        },
      ],
      summaryLinks: [
        { slideIndex: 1, label: '1. Seafood salad & smoked salmon', isHighlight: false },
        { slideIndex: 2, label: '2. Homemade crêpes, prawns & porcini', isHighlight: false },
        { slideIndex: 3, label: '3. Pistachio-crusted salmon steak', isHighlight: false },
        { slideIndex: 4, label: '4. Warm Zampone with lentils', isHighlight: false },
        { slideIndex: 5, label: '5. Panettone & Sparkling Wine (included)', isHighlight: true },
      ],
    },
    brindisi: {
      summary:
        "Midnight toast details at Stappo. At midnight we serve traditional panettone paired with a complimentary glass of sparkling wine included in the menu, separate from the savory zampone and lentils course. Dinner wines remain available à la carte.",
      listenPrompt: 'Listening: "back", "toast", "wines"',
      backAria: 'Back to menu carousel',
      headerKicker: "Stappo · New Year's Eve",
      headerTitle: 'Midnight Toast',
      micOnAria: 'Disable voice commands',
      micOffAria: 'Enable voice commands (back, toast, wines)',
      voiceOnAria: 'Stop page voice narration',
      voiceOffAria: 'Listen to this page',
      imageAlt:
        'Artisanal panettone slice with a glass of sparkling wine for the 2027 toast',
      badgeIncluded: 'Included in menu',
      momentLabel: 'Dedicated Moment · December 31, 2026',
      title: 'Panettone & Sparkling Glass',
      description:
        'A dedicated moment at the stroke of midnight, served separately from the warm savory zampone and lentils course, to raise a glass together to 2027.',
      sparklingTitle: 'Complimentary sparkling wine',
      sparklingDesc: 'Included in the menu for the final toast',
      panettoneTitle: 'Traditional Panettone',
      panettoneDesc: 'Served separately as the sweet finale',
      winesTitle: 'Wines à la carte during dinner',
      winesDesc: 'Choose freely from our cellar wine list (extra)',
      celebrateBtn: 'Cheers to 2027',
      celebratingBtn: 'Happy 2027 from Stappo!',
      addressFooter: "Stappo — Via Duca D'Aosta 13, Cisternino",
      cmdBack: 'Command: Back to menu',
      cmdWines: 'Command: Wine list',
      cmdContacts: 'Command: Contacts',
      cmdCelebrate: 'Command: Cheers!',
      cmdRead: 'Command: Read aloud',
      cmdStop: 'Command: Stop',
    },
    vini: {
      summary:
        "Puglia wine selection at Stappo. Wines during dinner are not included in the fixed menu and can be ordered à la carte from our bottles and glasses in the dining room, from Negroamaro and Primitivo to Valle d'Itria whites. The midnight sparkling glass with panettone is complimentary.",
      listenPrompt: 'Listening: "back", "toast"',
      backAria: 'Back to menu carousel',
      headerKicker: 'Stappo · Cellar',
      headerTitle: 'Wines of Puglia',
      statusBadge: 'À la carte',
      micOnAria: 'Disable voice commands',
      micOffAria: 'Enable voice commands (back, toast)',
      voiceOnAria: 'Stop page voice narration',
      voiceOffAria: 'Listen to this page',
      imageAlt:
        'Bottles and glasses of Pugliese wine inside Stappo cellar in Cisternino',
      selectionBadge: 'Evening Selection',
      infoKicker: 'Guest Information',
      title: 'Wines ordered à la carte',
      description:
        'Dinner wines are not included in the menu price: you may freely order à la carte from the bottles and wines by the glass curated for December 31st from Puglia’s finest wineries.',
      redTitle: 'From Negroamaro to Primitivo',
      redDesc:
        'Structured reds, Salento rosés, and traditional sweet Primitivo',
      whiteTitle: "Whites from Valle d'Itria",
      whiteDesc:
        'Indigenous white varietals selected to pair with our seafood courses',
      toastTitle: 'Midnight toast included',
      toastDesc:
        'The sparkling wine glass served with panettone is complimentary in the menu',
      backToMenuBtn: 'Back to menu carousel',
      footerNote: 'Stappo — Ask our staff for cellar availability',
      cmdBack: 'Command: Back to menu',
      cmdToast: 'Command: Midnight Toast',
      cmdContacts: 'Command: Contacts',
      cmdRead: 'Command: Read aloud',
      cmdStop: 'Command: Stop',
    },
    contatti: {
      summary:
        "Final greetings from Mauro Amato, owner of Stappo Street Wine and Food in Cisternino, at Via Duca D'Aosta 13. From here you can book a table via WhatsApp, call us, send an email, or open Google Maps directions.",
      shareTitle: "Stappo — New Year's Eve Dinner 2027",
      shareText: [
        "Stappo — Street Wine & Food (Via Duca D'Aosta 13, Cisternino)",
        "New Year's Eve Dinner · December 31, 2026 (€ 65 / guest)",
        '1. Bari-style seafood salad & smoked salmon rose',
        '2. Homemade crêpes with ricotta, prawns & porcini',
        '3. Pistachio-crusted salmon steak with turmeric & saffron rustic potatoes',
        '4. Warm Zampone with lentils (savory course)',
        'Midnight Toast: Panettone & Sparkling glass (included)',
        'Dinner wines available à la carte · Mauro Amato',
      ].join('\n'),
      listenPrompt: 'Listening: "back", "toast", "wines"',
      backAria: 'Back to menu carousel',
      headerKicker: 'Stappo · Cisternino',
      headerTitle: 'Mauro Amato',
      micOnAria: 'Disable voice commands',
      micOffAria: 'Enable voice commands (back, toast, wines)',
      voiceOnAria: 'Stop page voice narration',
      voiceOffAria: 'Listen to this page',
      imageAlt:
        'Mauro Amato, owner of Stappo Street Wine & Food outside number 13 in Cisternino',
      thankBadge: 'Warmest Thanks',
      ownerRole: 'Owner · Stappo',
      title: 'We look forward to welcoming you',
      description:
        'A heartfelt thank you from Mauro Amato for exploring our New Year’s Eve menu. Reserve your table to celebrate 2027 or enjoy an evening of Pugliese food and wine in Cisternino.',
      whatsappBtn: 'Book on WhatsApp',
      whatsappMessage:
        'Hi Mauro, I would like to book a table at Stappo!',
      callBtn: 'Call',
      emailBtn: 'Send Email',
      emailSubject: "Stappo New Year's Eve Booking",
      facebookBtn: 'Follow on Facebook',
      mapTitle: 'How to reach Stappo',
      mapExpand: 'Expand',
      workspaceBtn: 'Manage via Gmail & Google Forms',
      shareBtn: 'Save or share menu',
      backToMenuBtn: 'Back to menu carousel',
      sharedToast: 'Menu shared!',
      copiedToast: 'Menu copied to clipboard!',
      shareFallbackToast: 'Menu ready to share',
      cmdBack: 'Command: Back to menu',
      cmdToast: 'Command: Midnight Toast',
      cmdWines: 'Command: Wine list',
      cmdShare: 'Command: Save menu',
      cmdRead: 'Command: Read aloud',
      cmdStop: 'Command: Stop',
    },
    mapScreen: {
      backAria: 'Back to menu carousel',
      headerKicker: 'Stappo · Cisternino',
      headerTitle: 'Directions',
      civicBadge: 'No. 13',
      kicker: 'Google Maps · Navigation',
      title: 'Get to Stappo in Cisternino',
      description:
        "Search your starting point or use your current location to calculate the route to Via Duca D'Aosta 13, download turn-by-turn directions, or launch your GPS navigator.",
      contactsCta: 'Go to Thanks & Contacts',
    },
    mapPanel: {
      loadingPlace: 'Finding Stappo on Google Maps...',
      notFoundError: 'Restaurant location could not be found right now.',
      loadError:
        'Unable to load Google Maps location. Please check your connection and retry.',
      noRouteError: 'No route found from the selected starting point.',
      routeError: 'Unable to calculate the route right now.',
      geoUnsupported: 'Geolocation is not supported on this device.',
      geoDenied:
        'Location permission denied. Search a starting address above.',
      myLocationLabel: 'My current location',
      fallbackStep: 'Continue along the route',
      modeWalking: 'Walking',
      modeDriving: 'Driving',
      directionsFileHeader: 'STAPPO — STREET WINE & FOOD',
      directionsSubtitle: "New Year's Eve Dinner 2027 · December 31, 2026",
      destinationLabel: 'Destination',
      addressLabel: 'Address',
      navigatorLinkLabel: 'Navigator link',
      originLabel: 'Origin',
      modeLabel: 'Travel mode',
      distanceLabel: 'Distance',
      etaLabel: 'Estimated time',
      stepsHeader: 'TURN-BY-TURN DIRECTIONS:',
      directionsHint:
        'Tip: open the navigator link above to start GPS turn-by-turn guidance to Stappo.',
      downloadedFeedback: 'Directions saved!',
      computeHeader: 'Plan route to Stappo',
      carBtn: 'Drive',
      walkBtn: 'Walk',
      locatingBtn: 'Detecting location...',
      useLocationBtn: 'Use my current location',
      computingRoute: 'Calculating directions...',
      fromPrefix: 'From:',
      viewSteps: (count) => `View turn-by-turn steps (${count})`,
      downloadBtn: 'Save directions',
      openNavigatorBtn: 'Open navigator',
      unconfiguredText:
        'Interactive map is not configured. You can still open directions in Google Maps.',
      originDefaultLabel: 'Starting point',
      autocompletePlaceholder: 'Search starting address...',
    },
    workspace: {
      headerKicker: 'Stappo · Google Workspace',
      headerTitle: 'Gmail & Google Forms',
      logoutBtn: 'Sign out',
      checkingAuth: 'Checking Google session...',
      authKicker: 'Secure Connection',
      authTitle: 'Connect Gmail & Google Forms',
      authDesc:
        "Sign in with your Google account to read and send New Year's Eve reservation emails via Gmail and create or view registration forms in Google Forms.",
      gmailFeatureTitle: 'Live Gmail Inbox',
      gmailFeatureDesc:
        'Browse recent emails and send 2027 Dinner confirmations with explicit approval.',
      formsFeatureTitle: 'Google Forms & Responses',
      formsFeatureDesc:
        'Create a booking form for the Gala Dinner and review guest submissions.',
      signingInBtn: 'Signing in...',
      signInBtn: 'Sign in with Google',
      authPopupError:
        'Sign-in cancelled or blocked. Allow popups to connect your Google account.',
      authSuccess: 'Google sign-in complete.',
      sessionExpired:
        'Your Google session has expired. Please sign in again to continue.',
      connectedAccount: 'Connected Account',
      defaultAccountName: 'Google Account',
      tabGmail: 'Gmail',
      tabForms: 'Google Forms',
      closeNoticeAria: 'Dismiss notice',
      closeErrorAria: 'Dismiss error',
      gmailTitle: 'Mail & Reservations',
      writeEmailBtn: 'Compose Email',
      closeComposerBtn: 'Close',
      toLabel: 'Recipient',
      toPlaceholder: 'e.g. guest@example.com',
      subjectLabel: 'Subject',
      defaultSubject: "New Year's Eve 2027 Booking — Stappo",
      bodyLabel: 'Message',
      defaultBody:
        "Hi Mauro,\n\nI would like to book a table for Stappo's New Year's Eve 2027 Dinner.\nParty size: 2\nPreferred time: 8:30 PM\n\nThank you!",
      insertMenuBtn: 'Insert Gala Menu',
      insertMenuPrefix:
        "Here is the Stappo New Year's Eve 2027 Dinner summary:",
      sendEmailBtn: 'Send via Gmail',
      searchPlaceholder: 'Search Gmail (e.g. Stappo, Booking)...',
      searchAria: 'Search Gmail messages',
      refreshGmailAria: 'Refresh Gmail inbox',
      noMessagesTitle: 'No messages found',
      noMessagesSearch: 'Try a different search query.',
      noMessagesEmpty: 'No recent matching messages found in your Gmail inbox.',
      replyBtn: 'Reply',
      trashBtn: 'Trash',
      fillFieldsError:
        'Please fill in recipient, subject, and message before sending.',
      confirmSendTitle: 'Send email via Gmail?',
      confirmSendDesc:
        'You are about to send a real email from your connected Gmail account.',
      confirmToPrefix: 'To:',
      confirmSubjectPrefix: 'Subject:',
      confirmSendBtn: 'Send Email',
      emailSentStatus: (to) => `Email sent successfully to ${to}.`,
      confirmTrashTitle: 'Move message to Trash?',
      confirmTrashDesc:
        'This message will be moved to Trash in your Gmail account.',
      confirmFromPrefix: 'From:',
      confirmTrashBtn: 'Move to Trash',
      trashedStatus: 'Message moved to Gmail Trash.',
      newFormKicker: 'New Booking Form',
      createFormTitle: 'Create 2027 Dinner Google Form',
      defaultFormTitle: "Stappo — New Year's Eve 2027 Booking",
      formTitlePlaceholder: 'Google Form title...',
      formTitleAria: 'New Google Form title',
      includeQuestionsLabel:
        'Include preset fields (Name, Guests, Contact, Allergies/Wines)',
      createFormBtn: 'Create Form on Google Forms',
      confirmCreateFormTitle: 'Create a new Google Form?',
      confirmCreateFormDesc:
        'A new form will be created in your Google Drive to collect dinner bookings.',
      confirmFormTitlePrefix: 'Title:',
      confirmFormFieldsYes:
        'Included fields: Full Name, Guest Count, Contact Info, Allergies/Wines',
      confirmFormFieldsNo: 'Blank form without preset questions',
      confirmCreateFormBtn: 'Create Form',
      formCreatedStatus: (title) => `Form "${title}" created on Google Forms.`,
      yourFormsTitle: 'Your Google Forms',
      refreshFormsAria: 'Refresh forms list',
      pasteFormIdPlaceholder: 'Or paste a Google Form ID...',
      formIdAria: 'Google Form ID',
      openFormBtn: 'Open',
      noFormsFound:
        'No Google Forms found in your Drive. Create your first form above.',
      loadingFormDetail: 'Loading questions and responses...',
      selectedFormKicker: 'Selected Form',
      openPublicFormBtn: 'Open Public Form',
      questionsCount: (count) => `Questions (${count})`,
      noQuestions: 'This form does not have any questions yet.',
      requiredBadge: 'Required',
      responsesCount: (count) => `Received Responses (${count})`,
      refreshResponsesBtn: 'Refresh responses',
      noResponses:
        'No responses received yet. Share the public form link with your guests!',
      guestLabel: 'Guest',
      loadGmailError: 'Unable to load Gmail messages.',
      loadFormsError: 'Unable to load Google Forms.',
      loadFormDetailError: 'Unable to open Google Form.',
      opFailedError: 'Operation failed.',
      modalCancel: 'Cancel',
      modalSending: 'Processing...',
      localeCode: 'en-US',
    },
  },

  fr: {
    navAriaLabel: 'Sections Réveillon Stappo',
    navTabs: {
      carosello: 'Menu',
      brindisi: 'Vœux',
      vini: 'Vins',
      mappa: 'Carte',
      contatti: 'Contacts',
      workspace: 'Gmail',
    },
    quotaBannerPrefix:
      'Quota Google Maps Platform atteint. Si vous êtes le propriétaire, consultez le ',
    quotaBannerLink: 'site développeurs Maps',
    quotaBannerSuffix: ' pour mettre à jour votre compte.',
    carousel: {
      progressAria: 'Progression du menu',
      slideStepAria: (idx, title) => `Aller à l’étape ${idx + 1} : ${title}`,
      slideGroupAria: (idx, total) => `${idx + 1} sur ${total}`,
      sectionAria: 'Menu dégustation de la Saint-Sylvestre',
      dotsAria: 'Indicateurs des fiches',
      dotAria: (idx) => `Fiche ${idx + 1}`,
      micOnAria: 'Désactiver les commandes vocales',
      micOffAria: 'Activer les commandes vocales (suivant, retour, vœux)',
      voiceOnAria: 'Arrêter la lecture vocale de la page',
      voiceOffAria: 'Écouter la page avec une voix naturelle',
      voiceLoadingAria: 'Génération de la voix naturelle en cours',
      autoplayPauseAria: 'Mettre le défilement en pause',
      autoplayPlayAria: 'Reprendre le défilement automatique',
      listenPrompt: 'À l’écoute : "suivant", "retour", "vins"',
      perPerson: '65 €',
      pairingPrefix: 'À la carte (extra) :',
      toastIncludedLink: 'Coupe de bulles de minuit incluse dans le menu',
      toastOpenAria: 'Ouvrir le détail des vœux et du panettone',
      summaryFooterNote:
        'Vins à la carte · Coupe de bulles offerte à minuit · @stappo',
      contactsCta: 'Remerciements & Contacts',
      replayCta: 'Revoir depuis le début',
      prevSlideAria: 'Fiche précédente',
      nextCta: 'Suivant',
      restartCta: 'Début',
      cmdNext: 'Commande : Suivant',
      cmdPrev: 'Commande : Retour',
      cmdStart: 'Commande : Début',
      cmdCourse1: 'Commande : Entrée',
      cmdCourse2: 'Commande : Premier plat',
      cmdCourse3: 'Commande : Plat principal',
      cmdCourse4: 'Commande : Zampone',
      cmdToast: 'Commande : Vœux de minuit',
      cmdPanettone: 'Commande : Panettone',
      cmdWines: 'Commande : Carte des vins',
      cmdContacts: 'Commande : Contacts',
      cmdSummary: 'Commande : Récapitulatif',
      cmdRead: 'Commande : Lire',
      cmdStop: 'Commande : Stop',
      slides: [
        {
          id: 'apertura',
          badge: '31 Décembre 2026',
          priceBadge: '65 € / personne',
          kicker: 'Parcours Dégustation',
          title: 'Réveillon de la Saint-Sylvestre',
          description:
            'Trinquons ensemble à l’arrivée de 2027 ! Découvrez les plats du menu (vins à la carte ; coupe de bulles finale incluse).',
          location: "Via Duca D'Aosta 13, Cisternino",
          imageUrl: STAPPO_IMAGES.logoAndOpening,
          imageAlt:
            'Stappo Street Wine & Food à Cisternino, enseigne en bois, verre de vin rouge et trulli',
          voiceSummary:
            'Bienvenue chez Stappo, Street Wine and Food à Cisternino. Voici notre Réveillon de la Saint-Sylvestre du 31 décembre 2026 à soixante-cinq euros par personne : quatre plats gastronomiques avec la coupe de bulles de minuit offerte.',
        },
        {
          id: 'antipasto',
          badge: 'Plat 01 · Entrée',
          kicker: 'Mer & Tradition',
          title: 'Salade de mer à la barese',
          description:
            'Salade de mer traditionnelle à la barese assaisonnée au vinaigre de cidre, accompagnée d’une rose de saumon fumé au zeste de citron et poivre rose.',
          pairing: "Verdeca Valle d'Itria IGP",
          imageUrl: STAPPO_IMAGES.antipastoMare,
          imageAlt: 'Salade de mer à la barese et rose de saumon fumé',
          voiceSummary:
            "Premier plat, entrée : salade de mer traditionnelle à la barese au vinaigre de cidre, accompagnée d'une rose de saumon fumé au zeste de citron et poivre rose. Accord conseillé à la carte : Verdeca Valle d'Itria IGP.",
        },
        {
          id: 'primo',
          badge: 'Plat 02 · Premier Plat',
          kicker: 'Pâtes Artisanales',
          title: 'Crêpes salées maison',
          description:
            'Crespelle faites maison farcies d’une crème de ricotta onctueuse, gambas et cèpes.',
          pairing: "Minutolo Valle d'Itria IGP",
          imageUrl: STAPPO_IMAGES.primoCrespelle,
          imageAlt:
            'Crêpes maison garnies de crème de ricotta, gambas et cèpes',
          voiceSummary:
            "Deuxième plat : crespelle faites maison garnies d'une crème de ricotta, gambas et cèpes. Accord conseillé à la carte : Minutolo Valle d'Itria IGP.",
        },
        {
          id: 'secondo',
          badge: 'Plat 03 · Plat Principal',
          kicker: 'Plat de Résistance',
          title: 'Pavé de saumon aux pistaches',
          description:
            'Pavé de saumon en croûte de pistaches sur velouté de petits pois, accompagné de pomme de terre rustique au curcuma et safran.',
          pairing: 'Rosato Negroamaro Salento IGP',
          imageUrl: STAPPO_IMAGES.secondoSalmone,
          imageAlt:
            'Pavé de saumon en croûte de pistaches sur velouté de petits pois avec pomme de terre rustique au curcuma et safran',
          voiceSummary:
            'Troisième plat, plat principal : pavé de saumon en croûte de pistaches sur velouté de petits pois, accompagné de pomme de terre rustique au curcuma et au safran. Accord conseillé à la carte : Rosato Negroamaro Salento IGP.',
        },
        {
          id: 'zampone',
          badge: 'Plat 04 · Tradition',
          kicker: 'Plat Chaud Traditionnel',
          title: 'Zampone aux lentilles',
          description:
            'Zampone traditionnel servi chaud avec des lentilles porte-bonheur. Un plat salé dédié, servi séparément du dessert.',
          pairing: 'Primitivo di Manduria DOP',
          imageUrl: STAPPO_IMAGES.tradizioneZampone,
          imageAlt:
            'Zampone chaud traditionnel aux lentilles servi comme plat salé',
          voiceSummary:
            'Quatrième plat : zampone traditionnel servi chaud avec ses lentilles porte-bonheur, présenté comme un plat salé distinct du dessert. Accord conseillé à la carte : Primitivo di Manduria DOP.',
        },
        {
          id: 'panettone',
          badge: 'Inclus dans le menu',
          badgeVariant: 'secondary',
          kicker: 'Moment Dédié · Minuit',
          title: 'Panettone & Bulles',
          description:
            'Aux douze coups de minuit : part de panettone artisanal accompagnée de sa coupe de bulles offerte pour célébrer 2027.',
          imageUrl: STAPPO_IMAGES.brindisiPanettone,
          imageAlt:
            'Part de panettone artisanal avec coupe de bulles pour le toast de minuit',
          isToast: true,
          voiceSummary:
            'Toast de minuit : une part de panettone traditionnel servie séparément avec une coupe de bulles offerte et incluse dans le menu pour accueillir 2027.',
        },
        {
          id: 'riepilogo',
          badge: 'Vins à la carte',
          kicker: 'Récapitulatif Soirée',
          title: 'Stappo — 31 Déc',
          description: "Via Duca D'Aosta 13, Cisternino · Par personne",
          isSummary: true,
          voiceSummary:
            'Récapitulatif du réveillon chez Stappo : soixante-cinq euros par personne avec le toast de minuit inclus. Les vins de table sont commandés à la carte.',
        },
      ],
      summaryLinks: [
        { slideIndex: 1, label: '1. Salade de mer & saumon fumé', isHighlight: false },
        { slideIndex: 2, label: '2. Crêpes maison ricotta, gambas & cèpes', isHighlight: false },
        { slideIndex: 3, label: '3. Saumon en croûte de pistaches', isHighlight: false },
        { slideIndex: 4, label: '4. Zampone chaud aux lentilles', isHighlight: false },
        { slideIndex: 5, label: '5. Panettone & Bulles (offert)', isHighlight: true },
      ],
    },
    brindisi: {
      summary:
        'Détails du toast de minuit chez Stappo. À minuit, nous servons le panettone traditionnel accompagné d’une coupe de bulles offerte dans le menu, séparément du plat salé de zampone aux lentilles. Les vins du dîner restent disponibles à la carte.',
      listenPrompt: 'À l’écoute : "retour", "trinquer", "vins"',
      backAria: 'Retour au carrousel du menu',
      headerKicker: 'Stappo · Saint-Sylvestre',
      headerTitle: 'Toast de Minuit',
      micOnAria: 'Désactiver les commandes vocales',
      micOffAria: 'Activer les commandes vocales (retour, trinquer, vins)',
      voiceOnAria: 'Arrêter la lecture vocale',
      voiceOffAria: 'Écouter cette page',
      imageAlt:
        'Part de panettone artisanal servie avec une coupe de bulles pour 2027',
      badgeIncluded: 'Inclus dans le menu',
      momentLabel: 'Moment Dédié · 31 Décembre 2026',
      title: 'Panettone & Coupe de Bulles',
      description:
        'Un instant privilégié aux douze coups de minuit, servi séparément du plat chaud de zampone et lentilles, pour lever notre verre ensemble à 2027.',
      sparklingTitle: 'Coupe de bulles offerte',
      sparklingDesc: 'Incluse dans le menu pour les vœux de minuit',
      panettoneTitle: 'Panettone traditionnel',
      panettoneDesc: 'Servi séparément en note finale sucrée',
      winesTitle: 'Vins du dîner à la carte',
      winesDesc: 'Choisissez librement sur notre carte des vins (extra)',
      celebrateBtn: 'Trinquons à 2027',
      celebratingBtn: 'Bonne année 2027 chez Stappo !',
      addressFooter: "Stappo — Via Duca D'Aosta 13, Cisternino",
      cmdBack: 'Commande : Retour au menu',
      cmdWines: 'Commande : Carte des vins',
      cmdContacts: 'Commande : Contacts',
      cmdCelebrate: 'Commande : À votre santé !',
      cmdRead: 'Commande : Lire',
      cmdStop: 'Commande : Stop',
    },
    vini: {
      summary:
        "Carte des vins des Pouilles chez Stappo. Les vins pendant le repas ne sont pas inclus et se commandent à la carte en salle, du Negroamaro au Primitivo doux jusqu'aux blancs de la Valle d'Itria. La coupe de bulles avec le panettone est offerte.",
      listenPrompt: 'À l’écoute : "retour", "vœux"',
      backAria: 'Retour au carrousel du menu',
      headerKicker: 'Stappo · Cave',
      headerTitle: 'Vins des Pouilles',
      statusBadge: 'À la carte',
      micOnAria: 'Désactiver les commandes vocales',
      micOffAria: 'Activer les commandes vocales (retour, vœux)',
      voiceOnAria: 'Arrêter la lecture vocale',
      voiceOffAria: 'Écouter cette page',
      imageAlt:
        'Bouteilles et verres de vins des Pouilles dans la cave Stappo à Cisternino',
      selectionBadge: 'Sélection de la soirée',
      infoKicker: 'Note d’Information',
      title: 'Vins commandés à la carte',
      description:
        'Les vins pendant le dîner ne sont pas compris dans le menu : vous pourrez choisir librement à la carte parmi nos bouteilles et verres sélectionnés parmi les meilleurs domaines des Pouilles.',
      redTitle: 'Du Negroamaro au Primitivo',
      redDesc:
        'Rouges structurés, rosés du Salento et Primitivo doux traditionnel',
      whiteTitle: "Blancs de la Valle d'Itria",
      whiteDesc:
        'Cépages autochtones sélectionnés pour accompagner nos plats de la mer',
      toastTitle: 'Toast de minuit inclus',
      toastDesc:
        'La coupe de bulles servie avec le panettone est offerte dans le menu',
      backToMenuBtn: 'Retour au carrousel du menu',
      footerNote: 'Stappo — Demandez conseil à notre équipe en salle',
      cmdBack: 'Commande : Retour au menu',
      cmdToast: 'Commande : Toast de minuit',
      cmdContacts: 'Commande : Contacts',
      cmdRead: 'Commande : Lire',
      cmdStop: 'Commande : Stop',
    },
    contatti: {
      summary:
        "Remerciements de Mauro Amato, propriétaire de Stappo Street Wine and Food à Cisternino, Via Duca D'Aosta 13. Depuis cette page, réservez sur WhatsApp, appelez, envoyez un e-mail ou ouvrez l'itinéraire Google Maps.",
      shareTitle: 'Stappo — Réveillon de la Saint-Sylvestre 2027',
      shareText: [
        "Stappo — Street Wine & Food (Via Duca D'Aosta 13, Cisternino)",
        'Réveillon de la Saint-Sylvestre · 31 Décembre 2026 (65 € / personne)',
        '1. Salade de mer à la barese & rose de saumon fumé',
        '2. Crêpes maison ricotta, gambas & cèpes',
        '3. Pavé de saumon en croûte de pistaches, pomme de terre au curcuma et safran',
        '4. Zampone chaud aux lentilles (plat salé)',
        'Toast de Minuit : Panettone & Coupe de bulles (inclus)',
        'Vins à la carte · Mauro Amato',
      ].join('\n'),
      listenPrompt: 'À l’écoute : "retour", "vœux", "vins"',
      backAria: 'Retour au carrousel du menu',
      headerKicker: 'Stappo · Cisternino',
      headerTitle: 'Mauro Amato',
      micOnAria: 'Désactiver les commandes vocales',
      micOffAria: 'Activer les commandes vocales (retour, vœux, vins)',
      voiceOnAria: 'Arrêter la lecture vocale',
      voiceOffAria: 'Écouter cette page',
      imageAlt:
        'Mauro Amato, propriétaire de Stappo Street Wine & Food devant le restaurant au 13 à Cisternino',
      thankBadge: 'Merci de tout cœur',
      ownerRole: 'Propriétaire · Stappo',
      title: 'Nous vous attendons chez Stappo',
      description:
        'Un grand merci de la part de Mauro Amato pour avoir découvert notre menu du Réveillon. Réservez votre table pour fêter 2027 ou savourer cuisine et vins des Pouilles à Cisternino.',
      whatsappBtn: 'Réserver sur WhatsApp',
      whatsappMessage:
        'Bonjour Mauro, je souhaite réserver une table chez Stappo !',
      callBtn: 'Appeler',
      emailBtn: 'Envoyer un e-mail',
      emailSubject: 'Réservation Stappo Saint-Sylvestre',
      facebookBtn: 'Suivez-nous sur Facebook',
      mapTitle: 'Où trouver Stappo',
      mapExpand: 'Agrandir',
      workspaceBtn: 'Gérer via Gmail & Google Forms',
      shareBtn: 'Enregistrer ou partager le menu',
      backToMenuBtn: 'Retour au carrousel du menu',
      sharedToast: 'Menu partagé !',
      copiedToast: 'Menu copié dans le presse-papiers !',
      shareFallbackToast: 'Menu prêt à être partagé',
      cmdBack: 'Commande : Retour au menu',
      cmdToast: 'Commande : Toast de minuit',
      cmdWines: 'Commande : Carte des vins',
      cmdShare: 'Commande : Enregistrer le menu',
      cmdRead: 'Commande : Lire',
      cmdStop: 'Commande : Stop',
    },
    mapScreen: {
      backAria: 'Retour au carrousel du menu',
      headerKicker: 'Stappo · Cisternino',
      headerTitle: 'Comment Venir',
      civicBadge: 'N° 13',
      kicker: 'Google Maps · Navigation',
      title: 'Rejoindre Stappo à Cisternino',
      description:
        "Saisissez votre point de départ ou utilisez votre position pour calculer l’itinéraire vers Via Duca D'Aosta 13, télécharger la feuille de route ou lancer votre GPS.",
      contactsCta: 'Aller aux Remerciements & Contacts',
    },
    mapPanel: {
      loadingPlace: 'Recherche de Stappo sur Google Maps...',
      notFoundError: 'Position du restaurant introuvable pour le moment.',
      loadError:
        'Impossible de charger Google Maps. Vérifiez votre connexion et réessayez.',
      noRouteError: 'Aucun itinéraire trouvé depuis ce point de départ.',
      routeError: "Impossible de calculer l'itinéraire actuellement.",
      geoUnsupported: 'La géolocalisation n’est pas prise en charge.',
      geoDenied:
        'Accès à la position refusé. Recherchez une adresse ci-dessus.',
      myLocationLabel: 'Ma position actuelle',
      fallbackStep: "Continuer sur l'itinéraire",
      modeWalking: 'À pied',
      modeDriving: 'En voiture',
      directionsFileHeader: 'STAPPO — STREET WINE & FOOD',
      directionsSubtitle: 'Réveillon de la Saint-Sylvestre 2027 · 31 Décembre 2026',
      destinationLabel: 'Destination',
      addressLabel: 'Adresse',
      navigatorLinkLabel: 'Lien GPS',
      originLabel: 'Départ',
      modeLabel: 'Mode',
      distanceLabel: 'Distance',
      etaLabel: 'Durée estimée',
      stepsHeader: 'ITINÉRAIRE DÉTAILLÉ :',
      directionsHint:
        'Astuce : ouvrez le lien GPS ci-dessus pour lancer la navigation guidée jusqu’à Stappo.',
      downloadedFeedback: 'Itinéraire téléchargé !',
      computeHeader: 'Calculer l’itinéraire vers Stappo',
      carBtn: 'Voiture',
      walkBtn: 'À pied',
      locatingBtn: 'Localisation en cours...',
      useLocationBtn: 'Utiliser ma position actuelle',
      computingRoute: "Calcul de l'itinéraire...",
      fromPrefix: 'De :',
      viewSteps: (count) => `Voir les étapes (${count})`,
      downloadBtn: 'Télécharger',
      openNavigatorBtn: 'Ouvrir le GPS',
      unconfiguredText:
        'Carte interactive non configurée. Vous pouvez tout de même ouvrir l’itinéraire sur Google Maps.',
      originDefaultLabel: 'Point de départ',
      autocompletePlaceholder: 'Rechercher une adresse de départ...',
    },
    workspace: {
      headerKicker: 'Stappo · Google Workspace',
      headerTitle: 'Gmail & Google Forms',
      logoutBtn: 'Déconnexion',
      checkingAuth: 'Vérification de la session Google...',
      authKicker: 'Connexion Sécurisée',
      authTitle: 'Connecter Gmail & Google Forms',
      authDesc:
        'Connectez-vous avec votre compte Google pour lire et envoyer des e-mails de réservation via Gmail et gérer les formulaires d’inscription Google Forms.',
      gmailFeatureTitle: 'Boîte Gmail en direct',
      gmailFeatureDesc:
        'Consultez vos e-mails récents et envoyez des confirmations après validation explicite.',
      formsFeatureTitle: 'Formulaires & Réponses Google Forms',
      formsFeatureDesc:
        'Créez un formulaire de réservation pour le Réveillon et consultez les réponses.',
      signingInBtn: 'Connexion en cours...',
      signInBtn: 'Se connecter avec Google',
      authPopupError:
        'Connexion annulée ou bloquée. Autorisez les pop-ups pour connecter votre compte Google.',
      authSuccess: 'Connexion Google réussie.',
      sessionExpired:
        'Votre session Google a expiré. Veuillez vous reconnecter.',
      connectedAccount: 'Compte Connecté',
      defaultAccountName: 'Compte Google',
      tabGmail: 'Gmail',
      tabForms: 'Google Forms',
      closeNoticeAria: 'Fermer l’avis',
      closeErrorAria: 'Fermer l’erreur',
      gmailTitle: 'Messagerie & Réservations',
      writeEmailBtn: 'Écrire un e-mail',
      closeComposerBtn: 'Fermer',
      toLabel: 'Destinataire',
      toPlaceholder: 'ex. invite@exemple.fr',
      subjectLabel: 'Objet',
      defaultSubject: 'Réservation Réveillon 2027 — Stappo',
      bodyLabel: 'Message',
      defaultBody:
        'Bonjour Mauro,\n\nJe souhaite réserver une table pour le Réveillon de la Saint-Sylvestre 2027 chez Stappo.\nNombre de convives : 2\nHeure souhaitée : 20h30\n\nMerci !',
      insertMenuBtn: 'Insérer le menu du Réveillon',
      insertMenuPrefix:
        'Voici le récapitulatif du Réveillon 2027 chez Stappo :',
      sendEmailBtn: 'Envoyer via Gmail',
      searchPlaceholder: 'Rechercher dans Gmail (ex. Stappo)...',
      searchAria: 'Rechercher des messages Gmail',
      refreshGmailAria: 'Actualiser la boîte Gmail',
      noMessagesTitle: 'Aucun message trouvé',
      noMessagesSearch: 'Essayez avec d’autres mots-clés.',
      noMessagesEmpty:
        'Aucun message récent correspondant dans votre boîte Gmail.',
      replyBtn: 'Répondre',
      trashBtn: 'Corbeille',
      fillFieldsError:
        'Veuillez renseigner le destinataire, l’objet et le message.',
      confirmSendTitle: 'Envoyer l’e-mail via Gmail ?',
      confirmSendDesc:
        'Vous allez envoyer un véritable e-mail depuis votre compte Gmail connecté.',
      confirmToPrefix: 'À :',
      confirmSubjectPrefix: 'Objet :',
      confirmSendBtn: 'Envoyer',
      emailSentStatus: (to) => `E-mail envoyé avec succès à ${to}.`,
      confirmTrashTitle: 'Déplacer vers la corbeille ?',
      confirmTrashDesc:
        'Ce message sera déplacé vers la corbeille de votre compte Gmail.',
      confirmFromPrefix: 'De :',
      confirmTrashBtn: 'Mettre à la corbeille',
      trashedStatus: 'Message déplacé vers la corbeille Gmail.',
      newFormKicker: 'Nouveau Formulaire',
      createFormTitle: 'Créer un Google Form Réveillon 2027',
      defaultFormTitle: 'Stappo — Réservation Réveillon 2027',
      formTitlePlaceholder: 'Titre du formulaire Google...',
      formTitleAria: 'Titre du nouveau formulaire Google',
      includeQuestionsLabel:
        'Inclure les champs prêts (Nom, Convives, Contact, Allergies/Vins)',
      createFormBtn: 'Créer sur Google Forms',
      confirmCreateFormTitle: 'Créer un nouveau Google Form ?',
      confirmCreateFormDesc:
        'Un nouveau formulaire sera créé dans votre Google Drive pour recueillir les réservations.',
      confirmFormTitlePrefix: 'Titre :',
      confirmFormFieldsYes:
        'Champs inclus : Nom complet, Nombre de convives, Coordonnées, Allergies/Vins',
      confirmFormFieldsNo: 'Formulaire vide sans questions prédéfinies',
      confirmCreateFormBtn: 'Créer le formulaire',
      formCreatedStatus: (title) =>
        `Formulaire "${title}" créé sur Google Forms.`,
      yourFormsTitle: 'Vos Google Forms',
      refreshFormsAria: 'Actualiser la liste',
      pasteFormIdPlaceholder: 'Ou collez un ID de formulaire Google...',
      formIdAria: 'ID du formulaire Google',
      openFormBtn: 'Ouvrir',
      noFormsFound:
        'Aucun formulaire trouvé dans votre Drive. Créez-en un ci-dessus.',
      loadingFormDetail: 'Chargement des questions et réponses...',
      selectedFormKicker: 'Formulaire Sélectionné',
      openPublicFormBtn: 'Ouvrir le formulaire public',
      questionsCount: (count) => `Questions (${count})`,
      noQuestions: 'Ce formulaire ne contient pas encore de questions.',
      requiredBadge: 'Obligatoire',
      responsesCount: (count) => `Réponses reçues (${count})`,
      refreshResponsesBtn: 'Actualiser les réponses',
      noResponses:
        'Aucune réponse pour l’instant. Partagez le lien public avec vos invités !',
      guestLabel: 'Invité',
      loadGmailError: 'Impossible de charger les messages Gmail.',
      loadFormsError: 'Impossible de charger les formulaires Google.',
      loadFormDetailError: 'Impossible d’ouvrir le formulaire Google.',
      opFailedError: 'Échec de l’opération.',
      modalCancel: 'Annuler',
      modalSending: 'Envoi en cours...',
      localeCode: 'fr-FR',
    },
  },

  de: {
    navAriaLabel: 'Bereiche Stappo Silvestermenü',
    navTabs: {
      carosello: 'Menü',
      brindisi: 'Anstoß',
      vini: 'Weine',
      mappa: 'Karte',
      contatti: 'Kontakt',
      workspace: 'Gmail',
    },
    quotaBannerPrefix:
      'Google Maps Platform-Kontingent erreicht. Als App-Inhaber besuchen Sie bitte die ',
    quotaBannerLink: 'Maps-Entwicklerseite',
    quotaBannerSuffix: ', um Ihr Konto zu aktualisieren.',
    carousel: {
      progressAria: 'Fortschritt der Menüpräsentation',
      slideStepAria: (idx, title) => `Zu Karte ${idx + 1}: ${title}`,
      slideGroupAria: (idx, total) => `${idx + 1} von ${total}`,
      sectionAria: 'Silvester-Degustationsmenü',
      dotsAria: 'Kartenindikatoren',
      dotAria: (idx) => `Karte ${idx + 1}`,
      micOnAria: 'Sprachbefehle deaktivieren',
      micOffAria: 'Sprachbefehle aktivieren (weiter, zurück, anstoß)',
      voiceOnAria: 'Sprachausgabe stoppen',
      voiceOffAria: 'Seite mit natürlicher Stimme vorlesen lassen',
      voiceLoadingAria: 'Natürliche Stimme wird generiert',
      autoplayPauseAria: 'Automatisches Weiterblättern pausieren',
      autoplayPlayAria: 'Automatisches Weiterblättern fortsetzen',
      listenPrompt: 'Höre zu: "weiter", "zurück", "anstoß"',
      perPerson: '65 €',
      pairingPrefix: 'À-la-carte-Empfehlung:',
      toastIncludedLink: 'Mitternachts-Sektglas im Menü inbegriffen',
      toastOpenAria: 'Details zu Mitternachtsanstoß & Panettone öffnen',
      summaryFooterNote:
        'Weine à la carte · Mitternachts-Sektglas inklusive · @stappo',
      contactsCta: 'Dankeschön & Kontakt',
      replayCta: 'Von vorne ansehen',
      prevSlideAria: 'Vorherige Karte',
      nextCta: 'Weiter',
      restartCta: 'Start',
      cmdNext: 'Befehl: Weiter',
      cmdPrev: 'Befehl: Zurück',
      cmdStart: 'Befehl: Anfang',
      cmdCourse1: 'Befehl: Vorspeise',
      cmdCourse2: 'Befehl: Erster Gang',
      cmdCourse3: 'Befehl: Hauptgang',
      cmdCourse4: 'Befehl: Zampone',
      cmdToast: 'Befehl: Mitternachtsanstoß',
      cmdPanettone: 'Befehl: Panettone',
      cmdWines: 'Befehl: Weinkarte',
      cmdContacts: 'Befehl: Kontakt',
      cmdSummary: 'Befehl: Übersicht',
      cmdRead: 'Befehl: Vorlesen',
      cmdStop: 'Befehl: Stopp',
      slides: [
        {
          id: 'apertura',
          badge: '31. Dezember 2026',
          priceBadge: '65 € / Person',
          kicker: 'Degustationsmenü',
          title: 'Silvester-Galadinner',
          description:
            'Stoßen wir gemeinsam auf das Jahr 2027 an! Entdecken Sie die Gänge unseres Menüs (Weine à la carte; Glas Sekt um Mitternacht inklusive).',
          location: "Via Duca D'Aosta 13, Cisternino",
          imageUrl: STAPPO_IMAGES.logoAndOpening,
          imageAlt:
            'Stappo Street Wine & Food in Cisternino mit Holzschild, Rotweinglas und Trulli',
          voiceSummary:
            'Willkommen bei Stappo, Street Wine and Food in Cisternino. Unser Silvester-Galadinner am 31. Dezember 2026 für fünfundsechzig Euro pro Person umfasst vier feine Gänge sowie das inklusive Glas Sekt um Mitternacht.',
        },
        {
          id: 'antipasto',
          badge: 'Gang 01 · Vorspeise',
          kicker: 'Meer & Tradition',
          title: 'Meeresfrüchtesalat nach Barese-Art',
          description:
            'Traditioneller Meeresfrüchtesalat nach Barese-Art mit Apfelessig, begleitet von einer Räucherlachs-Rose mit Zitronenzeste und rosa Pfeffer.',
          pairing: "Verdeca Valle d'Itria IGP",
          imageUrl: STAPPO_IMAGES.antipastoMare,
          imageAlt:
            'Meeresfrüchtesalat nach Barese-Art mit Räucherlachs-Rose',
          voiceSummary:
            "Erster Gang, Vorspeise: traditioneller Meeresfrüchtesalat nach Barese-Art mit Apfelessig, begleitet von einer Räucherlachs-Rose mit Zitronenzeste und rosa Pfeffer. Weinempfehlung à la carte: Verdeca Valle d'Itria IGP.",
        },
        {
          id: 'primo',
          badge: 'Gang 02 · Erster Gang',
          kicker: 'Handgemachte Pasta',
          title: 'Hausgemachte Crespelle',
          description:
            'Hausgemachte herzhafte Crêpes gefüllt mit feiner Ricotta-Creme, Garnelen und Steinpilzen.',
          pairing: "Minutolo Valle d'Itria IGP",
          imageUrl: STAPPO_IMAGES.primoCrespelle,
          imageAlt:
            'Hausgemachte Crespelle mit Ricotta-Creme, Garnelen und Steinpilzen',
          voiceSummary:
            "Zweiter Gang: hausgemachte Crespelle gefüllt mit zarter Ricotta-Creme, Garnelen und Steinpilzen. Weinempfehlung à la carte: Minutolo Valle d'Itria IGP.",
        },
        {
          id: 'secondo',
          badge: 'Gang 03 · Hauptgang',
          kicker: 'Hauptgericht',
          title: 'Lachsfilet in Pistazienkruste',
          description:
            'Lachssteak in knuspriger Pistazienkruste auf Erbsen-Velouté, serviert mit rustikalen Kurkuma- und Safrankartoffeln.',
          pairing: 'Rosato Negroamaro Salento IGP',
          imageUrl: STAPPO_IMAGES.secondoSalmone,
          imageAlt:
            'Lachssteak in Pistazienkruste auf Erbsen-Velouté mit rustikalen Kurkuma-Safran-Kartoffeln',
          voiceSummary:
            'Dritter Gang, Hauptgericht: Lachssteak in Pistazienkruste auf samtigem Erbsen-Velouté mit rustikalen Kurkuma- und Safrankartoffeln. Weinempfehlung à la carte: Rosato Negroamaro Salento IGP.',
        },
        {
          id: 'zampone',
          badge: 'Gang 04 · Tradition',
          kicker: 'Warmer Traditionsgang',
          title: 'Zampone mit Linsen',
          description:
            'Traditioneller Zampone warm serviert mit Glückslinsen. Ein eigener herzhafter Gang, getrennt vom Dessert.',
          pairing: 'Primitivo di Manduria DOP',
          imageUrl: STAPPO_IMAGES.tradizioneZampone,
          imageAlt:
            'Warmer traditioneller Zampone mit Linsen als herzhafter Gang',
          voiceSummary:
            'Vierter Gang: traditioneller warmer Zampone mit Glückslinsen, serviert als eigenständiger herzhafter Gang vor dem Dessert. Weinempfehlung à la carte: Primitivo di Manduria DOP.',
        },
        {
          id: 'panettone',
          badge: 'Im Menü enthalten',
          badgeVariant: 'secondary',
          kicker: 'Eigener Moment · Mitternacht',
          title: 'Panettone & Schaumwein',
          description:
            'Pünktlich um Mitternacht: ein Stück traditioneller Panettone begleitet von einem Glas Schaumwein zum Anstoßen auf 2027.',
          imageUrl: STAPPO_IMAGES.brindisiPanettone,
          imageAlt:
            'Stück handwerklicher Panettone mit einem Glas Schaumwein um Mitternacht',
          isToast: true,
          voiceSummary:
            'Mitternachtsanstoß: ein Stück traditioneller Panettone, separat serviert mit einem im Menü enthaltenen Glas Schaumwein zur Begrüßung des Jahres 2027.',
        },
        {
          id: 'riepilogo',
          badge: 'Weine à la carte',
          kicker: 'Abendübersicht',
          title: 'Stappo — 31. Dez',
          description: "Via Duca D'Aosta 13, Cisternino · Pro Person",
          isSummary: true,
          voiceSummary:
            'Übersicht des Silvestermenüs bei Stappo: fünfundsechzig Euro pro Person inklusive Mitternachtsanstoß. Weine zum Essen werden à la carte bestellt.',
        },
      ],
      summaryLinks: [
        { slideIndex: 1, label: '1. Meeresfrüchtesalat & Räucherlachs', isHighlight: false },
        { slideIndex: 2, label: '2. Crespelle mit Ricotta, Garnelen & Steinpilzen', isHighlight: false },
        { slideIndex: 3, label: '3. Lachsfilet in Pistazienkruste', isHighlight: false },
        { slideIndex: 4, label: '4. Warmer Zampone mit Linsen', isHighlight: false },
        { slideIndex: 5, label: '5. Panettone & Schaumwein (inklusive)', isHighlight: true },
      ],
    },
    brindisi: {
      summary:
        'Details zum Mitternachtsanstoß bei Stappo. Um Mitternacht servieren wir traditionellen Panettone mit einem kostenlosen Glas Schaumwein, getrennt vom herzhaften Zampone-Gang. Tischweine bleiben à la carte bestellbar.',
      listenPrompt: 'Höre zu: "zurück", "anstoß", "weine"',
      backAria: 'Zurück zum Menü-Karussell',
      headerKicker: 'Stappo · Silvester',
      headerTitle: 'Mitternachtsanstoß',
      micOnAria: 'Sprachbefehle deaktivieren',
      micOffAria: 'Sprachbefehle aktivieren (zurück, anstoß, weine)',
      voiceOnAria: 'Sprachausgabe stoppen',
      voiceOffAria: 'Seite vorlesen lassen',
      imageAlt:
        'Stück Panettone mit Glas Schaumwein für den Silvesteranstoß 2027',
      badgeIncluded: 'Im Menü enthalten',
      momentLabel: 'Eigener Moment · 31. Dezember 2026',
      title: 'Panettone & Glas Schaumwein',
      description:
        'Ein besonderer Moment punkt Mitternacht, getrennt vom warmen herzhaften Zampone- und Linsengang, um gemeinsam auf 2027 anzustoßen.',
      sparklingTitle: 'Glas Schaumwein inklusive',
      sparklingDesc: 'Im Menü für den finalen Anstoß enthalten',
      panettoneTitle: 'Traditioneller Panettone',
      panettoneDesc: 'Separat als süßer Abschluss serviert',
      winesTitle: 'Weine zum Essen à la carte',
      winesDesc: 'Wählen Sie frei aus unserer Weinkarte (Extra)',
      celebrateBtn: 'Auf 2027 anstoßen',
      celebratingBtn: 'Frohes neues Jahr 2027 bei Stappo!',
      addressFooter: "Stappo — Via Duca D'Aosta 13, Cisternino",
      cmdBack: 'Befehl: Zurück zum Menü',
      cmdWines: 'Befehl: Weinkarte',
      cmdContacts: 'Befehl: Kontakt',
      cmdCelebrate: 'Befehl: Zum Wohl!',
      cmdRead: 'Befehl: Vorlesen',
      cmdStop: 'Befehl: Stopp',
    },
    vini: {
      summary:
        "Weinauswahl aus Apulien bei Stappo. Tischweine sind nicht im Menüpreis enthalten und können à la carte bestellt werden – vom Negroamaro über süßen Primitivo bis zu Weißweinen aus dem Valle d'Itria. Das Mitternachts-Glas Sekt zum Panettone ist inklusive.",
      listenPrompt: 'Höre zu: "zurück", "anstoß"',
      backAria: 'Zurück zum Menü-Karussell',
      headerKicker: 'Stappo · Weinkeller',
      headerTitle: 'Weine Apuliens',
      statusBadge: 'À la carte',
      micOnAria: 'Sprachbefehle deaktivieren',
      micOffAria: 'Sprachbefehle aktivieren (zurück, anstoß)',
      voiceOnAria: 'Sprachausgabe stoppen',
      voiceOffAria: 'Seite vorlesen lassen',
      imageAlt:
        'Flaschen und Gläser apulischer Weine im Weinkeller von Stappo in Cisternino',
      selectionBadge: 'Auswahl des Abends',
      infoKicker: 'Hinweis',
      title: 'Weine à la carte bestellbar',
      description:
        'Die Weine während des Essens sind nicht im Menü enthalten: Wählen Sie am 31. Dezember frei à la carte aus Flaschen und offenen Weinen der besten Weingüter Apuliens.',
      redTitle: 'Von Negroamaro bis Primitivo',
      redDesc:
        'Strukturierte Rotweine, Rosés aus dem Salento und süßer Primitivo',
      whiteTitle: "Weißweine aus dem Valle d'Itria",
      whiteDesc:
        'Autochthone Rebsorten, ideal abgestimmt auf unsere Fischgerichte',
      toastTitle: 'Mitternachtsanstoß inklusive',
      toastDesc:
        'Das Glas Schaumwein zum Panettone ist im Menüpreis inbegriffen',
      backToMenuBtn: 'Zurück zum Menü-Karussell',
      footerNote: 'Stappo — Fragen Sie unser Team nach der Tagesauswahl',
      cmdBack: 'Befehl: Zurück zum Menü',
      cmdToast: 'Befehl: Mitternachtsanstoß',
      cmdContacts: 'Befehl: Kontakt',
      cmdRead: 'Befehl: Vorlesen',
      cmdStop: 'Befehl: Stopp',
    },
    contatti: {
      summary:
        "Schlussworte von Mauro Amato, Inhaber von Stappo Street Wine and Food in Cisternino, Via Duca D'Aosta 13. Hier können Sie einen Tisch per WhatsApp reservieren, anrufen, eine E-Mail senden oder die Route auf Google Maps öffnen.",
      shareTitle: 'Stappo — Silvesterdinner 2027',
      shareText: [
        "Stappo — Street Wine & Food (Via Duca D'Aosta 13, Cisternino)",
        'Silvester-Galadinner · 31. Dezember 2026 (65 € / Person)',
        '1. Meeresfrüchtesalat nach Barese-Art & Räucherlachs-Rose',
        '2. Hausgemachte Crespelle mit Ricotta, Garnelen & Steinpilzen',
        '3. Lachsfilet in Pistazienkruste mit Kurkuma-Safran-Kartoffeln',
        '4. Warmer Zampone mit Linsen (herzhafter Gang)',
        'Mitternachtsanstoß: Panettone & Glas Schaumwein (inklusive)',
        'Weine zum Essen à la carte · Mauro Amato',
      ].join('\n'),
      listenPrompt: 'Höre zu: "zurück", "anstoß", "weine"',
      backAria: 'Zurück zum Menü-Karussell',
      headerKicker: 'Stappo · Cisternino',
      headerTitle: 'Mauro Amato',
      micOnAria: 'Sprachbefehle deaktivieren',
      micOffAria: 'Sprachbefehle aktivieren (zurück, anstoß, weine)',
      voiceOnAria: 'Sprachausgabe stoppen',
      voiceOffAria: 'Seite vorlesen lassen',
      imageAlt:
        'Mauro Amato, Inhaber von Stappo Street Wine & Food vor dem Lokal Nr. 13 in Cisternino',
      thankBadge: 'Herzlichen Dank',
      ownerRole: 'Inhaber · Stappo',
      title: 'Wir freuen uns auf Ihren Besuch',
      description:
        'Ein herzliches Dankeschön von Mauro Amato für Ihr Interesse an unserem Silvestermenü. Reservieren Sie Ihren Tisch für 2027 oder für einen genussvollen Abend in Cisternino.',
      whatsappBtn: 'Über WhatsApp reservieren',
      whatsappMessage:
        'Hallo Mauro, ich möchte gerne einen Tisch bei Stappo reservieren!',
      callBtn: 'Anrufen',
      emailBtn: 'E-Mail senden',
      emailSubject: 'Reservierung Stappo Silvester',
      facebookBtn: 'Auf Facebook folgen',
      mapTitle: 'Anfahrt zu Stappo',
      mapExpand: 'Vergrößern',
      workspaceBtn: 'Über Gmail & Google Forms verwalten',
      shareBtn: 'Menü speichern oder teilen',
      backToMenuBtn: 'Zurück zum Menü-Karussell',
      sharedToast: 'Menü geteilt!',
      copiedToast: 'Menü in die Zwischenablage kopiert!',
      shareFallbackToast: 'Menü zum Teilen bereit',
      cmdBack: 'Befehl: Zurück zum Menü',
      cmdToast: 'Befehl: Mitternachtsanstoß',
      cmdWines: 'Befehl: Weinkarte',
      cmdShare: 'Befehl: Menü speichern',
      cmdRead: 'Befehl: Vorlesen',
      cmdStop: 'Befehl: Stopp',
    },
    mapScreen: {
      backAria: 'Zurück zum Menü-Karussell',
      headerKicker: 'Stappo · Cisternino',
      headerTitle: 'Anfahrt',
      civicBadge: 'Hausnr. 13',
      kicker: 'Google Maps · Navigation',
      title: 'So erreichen Sie Stappo in Cisternino',
      description:
        "Suchen Sie Ihren Startpunkt oder nutzen Sie Ihren Standort, um die Route zur Via Duca D'Aosta 13 zu berechnen, die Wegbeschreibung herunterzuladen oder die Navigation zu starten.",
      contactsCta: 'Zu Dankeschön & Kontakt',
    },
    mapPanel: {
      loadingPlace: 'Suche Stappo auf Google Maps...',
      notFoundError: 'Standort des Restaurants derzeit nicht gefunden.',
      loadError:
        'Google Maps konnte nicht geladen werden. Bitte Verbindung prüfen.',
      noRouteError: 'Keine Route vom gewählten Startpunkt gefunden.',
      routeError: 'Route konnte derzeit nicht berechnet werden.',
      geoUnsupported: 'Standortermittlung wird auf diesem Gerät nicht unterstützt.',
      geoDenied:
        'Standortzugriff verweigert. Geben Sie oben eine Startadresse ein.',
      myLocationLabel: 'Mein aktueller Standort',
      fallbackStep: 'Route weiter folgen',
      modeWalking: 'Zu Fuß',
      modeDriving: 'Mit dem Auto',
      directionsFileHeader: 'STAPPO — STREET WINE & FOOD',
      directionsSubtitle: 'Silvesterdinner 2027 · 31. Dezember 2026',
      destinationLabel: 'Ziel',
      addressLabel: 'Adresse',
      navigatorLinkLabel: 'Navigationslink',
      originLabel: 'Start',
      modeLabel: 'Verkehrsmittel',
      distanceLabel: 'Entfernung',
      etaLabel: 'Geschätzte Dauer',
      stepsHeader: 'WEGBESCHREIBUNG:',
      directionsHint:
        'Tipp: Öffnen Sie den Navigationslink oben für die direkte GPS-Zielführung zu Stappo.',
      downloadedFeedback: 'Gespeichert!',
      computeHeader: 'Route zu Stappo berechnen',
      carBtn: 'Auto',
      walkBtn: 'Zu Fuß',
      locatingBtn: 'Standort wird ermittelt...',
      useLocationBtn: 'Meinen aktuellen Standort verwenden',
      computingRoute: 'Wegbeschreibung wird berechnet...',
      fromPrefix: 'Von:',
      viewSteps: (count) => `Wegbeschreibung anzeigen (${count})`,
      downloadBtn: 'Info laden',
      openNavigatorBtn: 'Navi öffnen',
      unconfiguredText:
        'Interaktive Karte nicht konfiguriert. Sie können die Route dennoch in Google Maps öffnen.',
      originDefaultLabel: 'Startpunkt',
      autocompletePlaceholder: 'Startadresse suchen...',
    },
    workspace: {
      headerKicker: 'Stappo · Google Workspace',
      headerTitle: 'Gmail & Google Forms',
      logoutBtn: 'Abmelden',
      checkingAuth: 'Google-Sitzung wird geprüft...',
      authKicker: 'Sichere Verbindung',
      authTitle: 'Gmail & Google Forms verbinden',
      authDesc:
        'Melden Sie sich mit Ihrem Google-Konto an, um Reservierungs-E-Mails über Gmail zu lesen und zu senden sowie Google Forms-Anmeldungen zu verwalten.',
      gmailFeatureTitle: 'Live Gmail-Posteingang',
      gmailFeatureDesc:
        'Aktuelle E-Mails ansehen und Silvester-Bestätigungen nach ausdrücklicher Freigabe senden.',
      formsFeatureTitle: 'Google Forms & Antworten',
      formsFeatureDesc:
        'Erstellen Sie ein Buchungsformular für das Galadinner und prüfen Sie Antworten.',
      signingInBtn: 'Anmeldung läuft...',
      signInBtn: 'Mit Google anmelden',
      authPopupError:
        'Anmeldung abgebrochen oder blockiert. Bitte Pop-ups für Google erlauben.',
      authSuccess: 'Google-Anmeldung abgeschlossen.',
      sessionExpired:
        'Ihre Google-Sitzung ist abgelaufen. Bitte melden Sie sich erneut an.',
      connectedAccount: 'Verbundenes Konto',
      defaultAccountName: 'Google-Konto',
      tabGmail: 'Gmail',
      tabForms: 'Google Forms',
      closeNoticeAria: 'Hinweis schließen',
      closeErrorAria: 'Fehler schließen',
      gmailTitle: 'Post & Reservierungen',
      writeEmailBtn: 'E-Mail schreiben',
      closeComposerBtn: 'Schließen',
      toLabel: 'Empfänger',
      toPlaceholder: 'z. B. gast@beispiel.de',
      subjectLabel: 'Betreff',
      defaultSubject: 'Reservierung Silvesterdinner 2027 — Stappo',
      bodyLabel: 'Nachricht',
      defaultBody:
        'Hallo Mauro,\n\nich möchte gerne einen Tisch für das Silvesterdinner 2027 bei Stappo reservieren.\nPersonenanzahl: 2\nGewünschte Uhrzeit: 20:30 Uhr\n\nVielen Dank!',
      insertMenuBtn: 'Silvestermenü einfügen',
      insertMenuPrefix:
        'Hier ist die Übersicht unseres Silvesterdinners 2027 bei Stappo:',
      sendEmailBtn: 'Über Gmail senden',
      searchPlaceholder: 'Gmail durchsuchen (z. B. Stappo)...',
      searchAria: 'Gmail-Nachrichten durchsuchen',
      refreshGmailAria: 'Gmail aktualisieren',
      noMessagesTitle: 'Keine Nachrichten gefunden',
      noMessagesSearch: 'Versuchen Sie einen anderen Suchbegriff.',
      noMessagesEmpty:
        'Keine passenden aktuellen Nachrichten in Ihrem Gmail-Postfach.',
      replyBtn: 'Antworten',
      trashBtn: 'Papierkorb',
      fillFieldsError:
        'Bitte Empfänger, Betreff und Nachricht ausfüllen.',
      confirmSendTitle: 'E-Mail über Gmail senden?',
      confirmSendDesc:
        'Sie senden eine echte E-Mail über Ihr verbundenes Gmail-Konto.',
      confirmToPrefix: 'An:',
      confirmSubjectPrefix: 'Betreff:',
      confirmSendBtn: 'E-Mail senden',
      emailSentStatus: (to) => `E-Mail erfolgreich an ${to} gesendet.`,
      confirmTrashTitle: 'Nachricht in den Papierkorb verschieben?',
      confirmTrashDesc:
        'Die Nachricht wird in den Papierkorb Ihres Gmail-Kontos verschoben.',
      confirmFromPrefix: 'Von:',
      confirmTrashBtn: 'In den Papierkorb',
      trashedStatus: 'Nachricht in den Gmail-Papierkorb verschoben.',
      newFormKicker: 'Neues Buchungsformular',
      createFormTitle: 'Google Form Silvester 2027 erstellen',
      defaultFormTitle: 'Stappo — Reservierung Silvester 2027',
      formTitlePlaceholder: 'Titel des Google-Formulars...',
      formTitleAria: 'Titel des neuen Google-Formulars',
      includeQuestionsLabel:
        'Standardfelder einfügen (Name, Gäste, Kontakt, Allergien/Weine)',
      createFormBtn: 'Auf Google Forms erstellen',
      confirmCreateFormTitle: 'Neues Google Form erstellen?',
      confirmCreateFormDesc:
        'In Ihrem Google Drive wird ein neues Formular für Reservierungen erstellt.',
      confirmFormTitlePrefix: 'Titel:',
      confirmFormFieldsYes:
        'Enthaltene Felder: Name, Gästeanzahl, Kontakt, Allergien/Weine',
      confirmFormFieldsNo: 'Leeres Formular ohne vorgegebene Fragen',
      confirmCreateFormBtn: 'Formular erstellen',
      formCreatedStatus: (title) =>
        `Formular "${title}" auf Google Forms erstellt.`,
      yourFormsTitle: 'Ihre Google Forms',
      refreshFormsAria: 'Formularliste aktualisieren',
      pasteFormIdPlaceholder: 'Oder Google-Form-ID einfügen...',
      formIdAria: 'Google-Form-ID',
      openFormBtn: 'Öffnen',
      noFormsFound:
        'Keine Google Forms in Ihrem Drive gefunden. Erstellen Sie oben das erste.',
      loadingFormDetail: 'Fragen und Antworten werden geladen...',
      selectedFormKicker: 'Ausgewähltes Formular',
      openPublicFormBtn: 'Öffentliches Formular öffnen',
      questionsCount: (count) => `Fragen (${count})`,
      noQuestions: 'Dieses Formular enthält noch keine Fragen.',
      requiredBadge: 'Pflichtfeld',
      responsesCount: (count) => `Erhaltene Antworten (${count})`,
      refreshResponsesBtn: 'Antworten aktualisieren',
      noResponses:
        'Noch keine Antworten erhalten. Teilen Sie den Link mit Ihren Gästen!',
      guestLabel: 'Gast',
      loadGmailError: 'Gmail-Nachrichten konnten nicht geladen werden.',
      loadFormsError: 'Google Forms konnten nicht geladen werden.',
      loadFormDetailError: 'Google Form konnte nicht geöffnet werden.',
      opFailedError: 'Vorgang fehlgeschlagen.',
      modalCancel: 'Abbrechen',
      modalSending: 'Wird ausgeführt...',
      localeCode: 'de-DE',
    },
  },
};
