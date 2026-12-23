/* Kalima — decks and cards. Egyptian Arabic, transliterated for an English speaker. */
const DECKS = [
  {
    id: "street",
    name: "Café and street",
    note: "Ordering, paying, asking for the bill.",
    tint: "mint",
    cards: [
      { ar: "قهوة", tr: "ahwa", en: "coffee", ex: "قهوة سادة، لو سمحت — ahwa saada, law samaht (a plain coffee, please)" },
      { ar: "شاي بالنعناع", tr: "shai bil na3na3", en: "mint tea", ex: "شاي بالنعناع كتير — shai bil na3na3 keteer (mint tea, lots of mint)" },
      { ar: "الحساب", tr: "el hesab", en: "the bill", ex: "الحساب لو سمحت — el hesab law samaht (the bill, please)" },
      { ar: "مياه", tr: "mayya", en: "water", ex: "مياه ساقعة — mayya sa2a3a (cold water)" },
      { ar: "عيش", tr: "3aish", en: "bread", ex: "عيش بلدي — 3aish baladi (local flatbread)" },
      { ar: "حلو", tr: "helw", en: "sweet / nice", ex: "ده حلو قوي — da helw awi (that is very nice)" },
      { ar: "كشري", tr: "koshary", en: "koshary", ex: "كشري بحجم وسط — koshary be 7agm wasat (a medium koshary)" },
      { ar: "بكام؟", tr: "bi kam?", en: "how much?", ex: "بكام الكوباية؟ — bi kam el kobaya? (how much is the cup?)" }
    ]
  },
  {
    id: "numbers",
    name: "Numbers and money",
    note: "Prices, change, and counting to ten.",
    tint: "amber",
    cards: [
      { ar: "واحد", tr: "wa7ed", en: "one", ex: "واحد قهوة — wa7ed ahwa (one coffee)" },
      { ar: "اتنين", tr: "etneen", en: "two", ex: "اتنين شاي — etneen shai (two teas)" },
      { ar: "تلاتة", tr: "talata", en: "three", ex: "تلاتة جنيه — talata geneh (three pounds)" },
      { ar: "عشرة", tr: "3ashara", en: "ten", ex: "عشرة جنيه — 3ashara geneh (ten pounds)" },
      { ar: "مية", tr: "meyya", en: "a hundred", ex: "مية جنيه — meyya geneh (a hundred pounds)" },
      { ar: "فكة", tr: "fakka", en: "change (coins)", ex: "معاك فكة؟ — ma3ak fakka? (do you have change?)" },
      { ar: "غالي", tr: "ghali", en: "expensive", ex: "ده غالي شوية — da ghali shwayya (that is a bit expensive)" },
      { ar: "رخيص", tr: "rekhees", en: "cheap", ex: "ده رخيص — da rekhees (that is cheap)" }
    ]
  },
  {
    id: "moving",
    name: "Getting around",
    note: "Taxis, directions, and where things are.",
    tint: "sky",
    cards: [
      { ar: "فين؟", tr: "feen?", en: "where?", ex: "فين المحطة؟ — feen el ma7atta? (where is the station?)" },
      { ar: "يمين", tr: "yemeen", en: "right", ex: "خد يمين — khod yemeen (turn right)" },
      { ar: "شمال", tr: "shemaal", en: "left", ex: "خد شمال — khod shemaal (turn left)" },
      { ar: "على طول", tr: "3ala tool", en: "straight ahead", ex: "على طول وبعدين يمين — 3ala tool we ba3dein yemeen (straight, then right)" },
      { ar: "قريب", tr: "2areeb", en: "near", ex: "قريب من هنا؟ — 2areeb men hena? (is it near here?)" },
      { ar: "بعيد", tr: "ba3eed", en: "far", ex: "ده بعيد — da ba3eed (that is far)" },
      { ar: "عربية", tr: "3arabeyya", en: "car", ex: "عايز عربية — 3ayez 3arabeyya (I want a car)" },
      { ar: "استنى", tr: "estanna", en: "wait", ex: "استنى شوية — estanna shwayya (wait a moment)" }
    ]
  },
  {
    id: "talk",
    name: "Small talk",
    note: "Greetings, thanks, and the polite words.",
    tint: "rose",
    cards: [
      { ar: "أهلاً", tr: "ahlan", en: "hello", ex: "أهلاً وسهلاً — ahlan wa sahlan (welcome)" },
      { ar: "صباح الخير", tr: "saba7 el kheir", en: "good morning", ex: "صباح الخير يا باشا — saba7 el kheir ya basha (good morning, sir)" },
      { ar: "شكراً", tr: "shukran", en: "thank you", ex: "شكراً جزيلاً — shukran gazilan (thank you very much)" },
      { ar: "لو سمحت", tr: "law samaht", en: "please / excuse me", ex: "لو سمحت، فين الحمام؟ — law samaht, feen el 7ammam? (excuse me, where is the toilet?)" },
      { ar: "معلش", tr: "ma3lesh", en: "never mind / sorry", ex: "معلش، مش مشكلة — ma3lesh, mesh moshkela (never mind, no problem)" },
      { ar: "إن شاء الله", tr: "insha'allah", en: "hopefully", ex: "بكرة إن شاء الله — bokra insha'allah (tomorrow, hopefully)" },
      { ar: "كمان", tr: "kaman", en: "also / more", ex: "عايز كمان واحد — 3ayez kaman wa7ed (I want one more)" },
      { ar: "بسلامة", tr: "be salama", en: "goodbye (go safely)", ex: "بسلامة، إلى اللقاء — be salama, ila el le2a (goodbye, see you)" }
    ]
  }
];

const DAILY_GOAL = 20;
