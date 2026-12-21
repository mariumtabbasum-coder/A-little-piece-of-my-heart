/**
 * PERSONAL ROMANTIC DATA CONFIGURATION — ROMAN URDU & NICKNAMES
 * 
 * Nicknames: Miann g, Jann g, Shehzadyyy, Mera Bacha
 * Theme: Black & Crimson Luxury Romantic
 * Song: "Tum Se Hi" — Mohit Chauhan (Jab We Met)
 */

import { ASSETS } from '../assets/images';

export interface MemoryPhoto {
  id: string;
  url: string;
  caption: string;
  date: string;
  location: string;
  rotation: number;
}

export interface TimelineMilestone {
  id: string;
  title: string;
  period: string;
  description: string;
  highlight: string;
}

export interface LoveReason {
  id: number;
  number: string;
  title: string;
  message: string;
  iconName: string;
}

export interface GiftItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  type: 'song' | 'gift' | 'message';
  content: {
    heading: string;
    body: string;
    extraNote?: string;
  };
}

export interface CouponItem {
  id: string;
  code: string;
  title: string;
  description: string;
  perk: string;
  accent: string;
}

export interface BucketCategory {
  id: string;
  title: string;
  description: string;
  items: {
    id: string;
    text: string;
    completed: boolean;
  }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    isCorrect: boolean;
    reaction: string;
  }[];
}

export const ROMANTIC_DATA = {
  // Recipient Profile with natural nicknames
  recipient: {
    name: "Miann g",
    nicknames: ["Miann g", "Jann g", "Shehzadyyy", "Mera Bacha"],
    durationYears: 6,
    durationDays: 2190,
    birthdayDisplay: "2 January",
  },
  
  // Section 01: Hero Section
  welcome: {
    subheading: "Meri Sab Se Pyari Zindagi Ke Liye Ek Khaas Surprise...",
    heading: "Happy Birthday, Meri Jaan! ❤️",
    supportingMessage: "Chhay saal ki yaadein, beinteha mohabbat, hazaron muskurahatein... aur ek aisa rishta jo har guzarte din ke saath aur bhi khoobsurat hota ja raha hai. 🥹❤️",
    birthdayCardHeading: "Aaj ka din sirf tumhare naam, meri jaan! ❤️",
    birthdayCardText: "Aaj meri duniya ke sab se special insaan ka din hai. Allah tumhein hamesha khush rakhe, meri har dua mein tum shamil ho. 🥹❤️",
    birthdayCardAmeen: "Allah tumhari zindagi ko khushiyon, kamyabiyon aur sukoon se bhar de. Ameen! ❤️",
    cta: "Open Your Surprise ♡",
  },

  // Section 02: Secret Envelope
  envelope: {
    prompt: "Mere Shehzadyyy, tumhare liye dil se kuch likha hai... khol kar toh dekho. 🥹❤️",
    instruction: "Open My Letter 💌",
    subPrompt: "Tap the seal to reveal my heart's message",
    waxText: "♡ MIANN ♡",
  },

  // Section 03: Deeply Emotional Love Letter in Roman Urdu
  loveLetter: {
    salutation: "Mere Jann g Ke Naam ❤️",
    paragraphs: [
      "Tumhein shayad andaza bhi nahi ke tum meri zindagi mein kitni ahmiyat rakhte ho. Main sach mein ek pal bhi tumhare baghair rehne ka soch nahi sakti. Chhay saal pehle jab hamari baat shuru hui thi, tab mujhe nahi pata tha ke tum meri poori duniya ban jaoge.",
      "Din chahe kitna bhi busy kyun na ho, dil ke kisi kone mein tum hamesha rehte ho. Tumhari ek muskurahat, tumhara pyaar se 'meri jaan' kehna, aur tumhara meri har choti bari baat ko dhyan se sunna... yeh sab meri rooh ka sukoon ban chuka hai.",
      "Mujhe tumhare saath sirf khushiyan nahi, har mushkil, har pareshani aur zindagi ka har rang share karna hai. Jab tum udas hote ho toh mera dil rota hai, aur jab tum khush hote ho toh meri duniya jagmaga uthti hai. Tumhare baghair har cheez adhoori lagti hai, mere Shehzadyyy.",
      "Bas kuch saal aur... phir tumhari Miann ki biwi banne ka mera khoobsurat sa khwab bhi haqeeqat ban jaye. 🥹❤️ Mujhe tumhare saath budhape tak chalna hai, subah ki chai saath peeni hai, aur har roz Allah ka shukr ada karna hai ke us ne mujhe tumhara banaya.",
      "Allah tumhein hamesha meri aankhon ke saamne khush aur salamat rakhe, tumhare har khwab ko poora kare aur hamare darmiyan mohabbat ko din ba din aur barhata rahe. Ameen! Happy Birthday mere sab se pyare insaan."
    ],
    closing: "Hamesha tumhari,",
    signature: "Tumhari Marium ❤️",
    postscript: "P.S. Chhay saal toh bas ek meethi si shuruaat thi... aage poori zindagi tumhare saath guzarni hai, mere bacha! ♡"
  },

  // Section 04: Memories in Roman Urdu
  defaultMemories: [
    {
      id: "mem-1",
      url: ASSETS.coupleFairylights,
      caption: "Meri sab se pyari yaad ❤️",
      date: "Khoobsurat Shaam",
      location: "Hamari Manpasand Jagah",
      rotation: -3,
    },
    {
      id: "mem-2",
      url: ASSETS.coupleSunset,
      caption: "Tum aur main, bas itna hi kaafi hai.",
      date: "Surmai Sunset",
      location: "Khamosh Manzar",
      rotation: 2,
    },
    {
      id: "mem-3",
      url: ASSETS.coupleCozy,
      caption: "Woh pal jo dil mein reh gaya.",
      date: "Garam Coffee Aur Baatein",
      location: "Hamara Sukoon",
      rotation: -2,
    },
    {
      id: "mem-4",
      url: ASSETS.memoryFour,
      caption: "Meri favourite muskurahat.",
      date: "Saalgirah Ka Khaas Din",
      location: "Mere Dil Ki Gehrai",
      rotation: 3,
    },
    {
      id: "mem-5",
      url: ASSETS.memoryFive,
      caption: "Hamari choti choti khushiyan.",
      date: "Chaandni Raat",
      location: "Khawabon Ki Duniya",
      rotation: -1,
    }
  ] as MemoryPhoto[],

  // Section 05: Timeline in Roman Urdu
  sixYearAnniversary: {
    title: "Chhay Saal Ka Be-Misaal Saath",
    subtitle: "2,190 din ki mohabbat, hansi aur ek doosre ko samajhne ka safar.",
    highlights: [
      {
        label: "Saath Barhna",
        text: "Ek doosre ke har mood aur har khamoshi ko bina bole pehchaan lena."
      },
      {
        label: "Atoot Aitebaar",
        text: "Ek aisa rishta jahan koi parda nahi, sirf sachi dosti aur wafa hai."
      },
      {
        label: "Choti Choti Khushiyan",
        text: "Chai ke ghont, late night baatein aur ek doosre ka haath thame chalna."
      }
    ]
  },

  defaultMilestones: [
    {
      id: "ms-1",
      title: "Hamari Pehli Baat",
      period: "Woh Pehla Lamha",
      description: "Ek aam si guftagu jo meri poori zindagi ka sab se khoobsurat morh ban gayi.",
      highlight: "Jahan se hamari kahani shuru hui"
    },
    {
      id: "ms-2",
      title: "Woh Khoobsurat Shuruaat",
      period: "Pehli Mulaqaat",
      description: "Tumhein pehli baar saamne dekh kar dil ne kaha ke bas yehi mera sukoon hai.",
      highlight: "Dhadkanon ka tezi se chalna"
    },
    {
      id: "ms-3",
      title: "Hamare Yaadgaar Lamhe",
      period: "Rishte Ki Gehrai",
      description: "Raaton ki lambi baatein, ek doosre ki baaton par hansna aur har dukh sukh mein saath dena.",
      highlight: "Hazaaron anmol yaadein"
    },
    {
      id: "ms-4",
      title: "Chhay Saal Ka Saath",
      period: "Unbreakable Bond",
      description: "2,190 din se hum har mausam mein ek doosre ka haath pakre aage barh rahe hain.",
      highlight: "Wafa aur sachai ka saboot"
    },
    {
      id: "ms-5",
      title: "Aur Abhi Toh Bohat Safar Baqi Hai",
      period: "Aaj Ka Khaas Din",
      description: "Aaj tumhari saalgirah par mera dil tumhare liye dher saari duaon se bhara hua hai.",
      highlight: "Tumhari muskurahat ka jashan"
    },
    {
      id: "ms-6",
      title: "Hamesha Ke Liye ❤️",
      period: "Hamara Mustaqbil",
      description: "Budhape tak tumhare saath chalna, ek doosre ke baal safaid hote dekhna aur hamesha pyaar karna.",
      highlight: "Hamesha tumhari Miann ban kar rehna"
    }
  ] as TimelineMilestone[],

  // Section 06: Reasons I Love You in Roman Urdu
  reasons: [
    {
      id: 1,
      number: "01",
      title: "Tumhari pyari si muskurahat.",
      message: "Jab tum muskurate ho toh meri saari thakan aur pareshani pal bhar mein hawa ho jaati hai. Tumhari hansi meri rooh ki khuraak hai.",
      iconName: "Shield"
    },
    {
      id: 2,
      number: "02",
      title: "Tumhara mera khayal rakhna.",
      message: "Bina mere bole meri har choti zaroorat aur mere dil ki baat ko samajh lena sirf tumhara hi kamaal hai, Jann g.",
      iconName: "Sparkles"
    },
    {
      id: 3,
      number: "03",
      title: "Tumhari choti choti shararatein.",
      message: "Mujhe tang karna, mere nakhre uthana aur har aam se lamhe ko hansi aur masti se bhar dena.",
      iconName: "HeartHandshake"
    },
    {
      id: 4,
      number: "04",
      title: "Tumhara mujhe special feel karwana.",
      message: "Duniya ke hazaron logon mein se tumne hamesha mujhe sab se khaas aur anmol hone ka ehsaas dilaya hai.",
      iconName: "Flame"
    },
    {
      id: 5,
      number: "05",
      title: "Tumhare saath guzra har lamha.",
      message: "Chahe hum chup chaap hi kyun na baithe hon, tumhari maujoodgi mere dil ko be-panah sukoon bakhsh-ti hai.",
      iconName: "Smile"
    },
    {
      id: 6,
      number: "06",
      title: "Tumhara meri zindagi mein hona.",
      message: "Tum meri zindagi ki woh sab se haseen dua ho jo Allah Ta'ala ne bina mangey meri jholi mein daal di.",
      iconName: "Gem"
    },
    {
      id: 7,
      number: "07",
      title: "Tumhari awaaz sun kar mera khush ho jana.",
      message: "Din bhar kitni bhi mushkilaat hon, phone par tumhari bas ek 'Hello' sun kar saari udaasi khatam ho jaati hai.",
      iconName: "Heart"
    },
    {
      id: 8,
      number: "08",
      title: "Bas tum, kyun ke tum mere ho. ❤️",
      message: "Mujhe tumse mohabbat karne ke liye kisi wajah ki zaroorat nahi. Main tumse be-inteha pyaar karti hoon kyun ke tum mere Shehzadyyy ho.",
      iconName: "Infinity"
    }
  ] as LoveReason[],

  // Section 07: Birthday Gifts in Roman Urdu (2 gift cards)
  gifts: [
    {
      id: "gift-2",
      number: "TOHFA 01",
      title: "Ek Chota Sa Tohfa",
      tagline: "Lifetime Pyaar Ka Golden Pass",
      type: "gift",
      content: {
        heading: "VIP Golden Romance Voucher ♡",
        body: "Yeh pass hamesha ke liye valid hai: Jab bhi thak jao ek lambi pyari si jappi, tumhara manpasand khana, late night drive, aur jab tum chaho bina behs ke tumhari har baat maan lena!",
        extraNote: "Expiry date: Kabhi nahi. Sirf aur sirf mere Miann g ke liye khaas!"
      }
    },
    {
      id: "gift-3",
      number: "TOHFA 02",
      title: "Dil Ki Ek Chupi Baat",
      tagline: "Rooh Ki Gehrai Se Ek Paigham",
      type: "message",
      content: {
        heading: "Mera Sab Se Keemti Raaz",
        body: "Mere Shehzadyyy, agar mujhe hazaar janam bhi mil jayein, toh main har baar sab crowds ko chorh kar sirf tumhein dhoond kar tumhara haath thaamoon gi. Tum meri zindagi ka sab se bara moajza ho.",
        extraNote: "Is baat ko hamesha apne dil ke paas mehfooz rakhna."
      }
    }
  ] as GiftItem[],

  // Section 08: Music — Tum Se Hi (Jab We Met)
  music: {
    defaultTitle: "Tum Se Hi",
    defaultArtist: "Mohit Chauhan",
    movie: "Jab We Met",
    openingLine: "Tum se hi din hota hai, surmai shaam aati hai...",
    duration: 323,
  },

  // Section 09: Final Surprise in Roman Urdu
  lastSurprise: {
    heading: "Ek Aakhri Baat, Mere Bacha...",
    message: "Tum meri zindagi ka woh khoobsurat hissa ho jise main kabhi khona nahi chahti. Bas itna chahti hoon ke hum yunhi ek doosre ka saath dete rahein, haste rahein aur apne har khwab ko mil kar poora karein. ❤️",
    quote: "Agar meri koi ek sab se bari dua hai, toh woh sirf ye hai ke tumhein hamesha muskurata aur khush dekhoon.",
    cta: "One Last Surprise...",
  },

  proposalScene: {
    badge: "Agli Zindagi Ka Khaas Wada",
    title: "Chhay Saal Ka Saath Aur Poori Zindagi Ka Iqdaam",
    leadVow: "Pehli baat se le kar aaj tak, tumne mujhe sachi wafa aur be-panah aitebaar ka matlab sikhaya hai. Tumhare saath hona meri zindagi ka sab se bara sukoon hai, Miann g.",
    theQuestion: "Kya tum hamesha yunhi mera haath thaame chalte rahoge, har din, har pal? 🥹",
    editableLocation: "Hamare Manpasand Aasman Ke Neeche",
    editableSeason: "Saalgirah Ka Mubarak Din",
    ringSymbolism: "Do dil, chhay saal, aur hamesha ka saath ♡"
  },

  // Final Page: Finale (Forever & Always in Roman Urdu)
  finale: {
    lines: [
      "Tum meri aaj bhi ho, meri aane wali har kal ki dua bhi.",
      "",
      "Tumhare saath zindagi ka har safar khoobsurat lagta hai.",
      "",
      "Happy Birthday, Mere Shehzadyyy!",
      "",
      "Main tumse beinteha mohabbat karti hoon. ❤️"
    ],
    restartButton: "Replay Our Story ♡"
  },

  foreverPromise: {
    vowTitle: "Mera Akhri Aur Hamesha Ka Wada",
    vowText: "Main wada karti hoon ke tumhari har khushi mein muskuraungi, tumhari pareshani mein dhaal banungi, aur har saal pehle se zyada mohabbat karungi. Chhay saal toh bas shuruaat thi, Jann g... hamari asli kahani toh hamesha ke liye hai.",
  },

  // SECTION 10 — OUR FOREVER PROMISE
  chooseYou: {
    heading: "Chhay Saal Baad Bhi, Main Tumhein Hi Chunoongi ❤️",
    message: "Agar mujhe dobara apni zindagi jeene ka mauqa mile, toh main har baar tumhein hi chunoon gi. Har baar, har zindagi mein.",
    question: "Miann g, kya tum hamesha mujhe chunte rahoge? 🥹",
    yesLabel: "Yes, Always! ❤️",
    thinkLabel: "Let Me Think... 😂",
    yesResponse: "Yeh sun kar dil khush ho gaya! Main bhi har zindagi mein sirf tumhein hi chunoon gi, mere Shehzadyyy! ❤️",
    funnyThinkMessages: [
      "Arrey Miann g! Yeh option toh hamari duniya mein hai hi nahi 😂❤️",
      "Chhay saal baad bhi sochne ka waqt chahiye? Chup kar ke HAAN par click karo! 😜",
      "Kahan bhag rahe ho? Tum hamesha ke liye mere ho, mera bacha! ❤️",
      "Ghalti se bhi 'Sochne Do' click nahi hoga! Haan par click karo meri jaan! 😂"
    ]
  },

  // SECTION 12 — A JAR FULL OF LOVE (20 Roman Urdu Love Notes)
  loveJar: {
    title: "Mohabbat Ka Bhara Huwa Jar",
    subtitle: "20 pyari si dil ki baatein jo sirf tumhare liye likhi hain. Jar par click kar ke ek note nikalo.",
    notes: [
      "Tumhari muskurahat meri duniya ki sab se pyari cheez hai, Jann g.",
      "Tumhare baghair mera koi bhi din mukammal nahi hota.",
      "Chhay saal baad bhi tumhara haath pakadna mere dil ko wahi sukoon deta hai.",
      "Allah kare hamari ye muskurahatein hamesha aise hi qaim rahein, ameen.",
      "Tum meri zindagi ka sab se khoobsurat aur safe tareen kona ho.",
      "Jab tum paas hote ho toh saari fikar aur darr pal bhar mein gayab ho jaate hain.",
      "Tumhari awaaz sun kar mere be-chain dil ko qaraar aa jata hai, Miann g.",
      "Mujhe garv hai us insaan par jo tum aaj ban chuke ho.",
      "Meri har subah aur har raat ki dua mein sirf tumhara naam hota hai.",
      "Tum meri zindagi ki sab se behtareen taqdeer ho, mere bacha.",
      "Hamari choti choti shararatein aur late night baatein meri rooh ka hissa hain.",
      "Ghar chaar deewaron ka naam nahi, mere liye ghar tum ho.",
      "Tumse mohabbat karna meri zindagi ka sab se aasaan aur khoobsurat faisla tha.",
      "Har zindagi mein, har morh par main sirf tumhara saath chunoon gi.",
      "Meri har zidd aur har nakhre ko itne pyaar se sehne ka shukriya, Shehzadyyy.",
      "Tumhari ek jappi meri saari thakan aur udaasi mita deti hai.",
      "Tumhare saath main bina kisi darr ke bilkul apni asliyat mein reh sakti hoon.",
      "Tum se hi mera din shuru hota hai aur tum par hi meri shaam dhalati hai.",
      "Bas kuch saal aur... phir hum hamesha ke liye ek ho jayein ge, inshaAllah.",
      "Chhay saal toh bas shuruaat thi, abhi toh poori zindagi tumhare saath jeeni hai! ❤️"
    ]
  },

  // SECTION 13 — YOUR SPECIAL LOVE COUPONS (Roman Urdu)
  loveCoupons: [
    {
      id: "cp-1",
      code: "JAPPI-001",
      title: "Ek Pyari Si Jappi",
      description: "Jab bhi thak jao ya pareshan ho, ek aisi garam jappi jo saari thakan mita kar dil ko sukoon de.",
      perk: "Foran Sukoon Aur Bepanah Pyaar",
      accent: "#FF3155"
    },
    {
      id: "cp-2",
      code: "DATE-002",
      title: "Tumhari Pasand Ki Date",
      description: "Tumhari manpasand jagah, tumhara favourite khana aur sirf hum dono ka be-rok-tok waqt.",
      perk: "Tumhari Pasand Ka Menu & Khaas Mahol",
      accent: "#D4AF37"
    },
    {
      id: "cp-3",
      code: "CUDDLE-003",
      title: "Ek Extra Cuddle",
      description: "Thandi subah ya shaam mein kambal mein sukoon se saath baith kar chai peene ka khaas pass.",
      perk: "Sardiyon Ki Garmi Aur Meethi Baatein",
      accent: "#FF85A1"
    },
    {
      id: "cp-4",
      code: "KHAAS-DIN-004",
      title: "Sirf Tumhare Liye Ek Khaas Din",
      description: "24 ghante jahan har faisla tumhara, har gaana tumhari marzi ka aur poora din tumhare naam.",
      perk: "Shehzadyyy Ka VIP Hukum Din",
      accent: "#C8102E"
    },
    {
      id: "cp-5",
      code: "SURPRISE-005",
      title: "Tumhari Pasand Ka Surprise",
      description: "Meri taraf se koi achanak pyara sa tohfa ya surprise treat jo tumhein muskurane par majboor kar de.",
      perk: "Dil Ko Chhoo Lene Wala Surprise",
      accent: "#FCE8E9"
    },
    {
      id: "cp-6",
      code: "YAAD-006",
      title: "Ek Yaadgaar Lamha",
      description: "Saath mil kar sunset dekhna, late drive par jana aur ek nayi khoobsurat yaad banana.",
      perk: "Hamesha Yaad Rehne Wala Safar",
      accent: "#D4AF37"
    }
  ] as CouponItem[],

  // BUCKET LIST (Tabs in English for buttons, items in Roman Urdu)
  bucketList: [
    {
      id: "bkt-places",
      title: "Places to Visit",
      description: "Woh khoobsurat jagahain jahan hum ne haath thaam kar chalna hai.",
      items: [
        { id: "p-1", text: "Kissi khamosh pahari par saath mil kar subah ka suraj nikalte dekhna", completed: false },
        { id: "p-2", text: "Baarish ke baad thandi mitti ki khushboo mein haath pakar kar walk karna", completed: false },
        { id: "p-3", text: "Sardiyon ki shaam ko kisi purani gali ki market mein ghoomna", completed: true },
        { id: "p-4", text: "Ek aisi khoobsurat jagah safar karna jahan sirf hum dono hon", completed: false }
      ]
    },
    {
      id: "bkt-experiences",
      title: "New Experiences",
      description: "Woh choti choti khushiyan jo hum ne mil kar jeeni hain.",
      items: [
        { id: "e-1", text: "Raat ko achanak drive par nikal kar favourite gaane gaana", completed: true },
        { id: "e-2", text: "Baarish mein terrace par saath baith kar garam chai peena", completed: true },
        { id: "e-3", text: "Saath mil kar koi maze daar khana pakana aur khoob hansna", completed: false },
        { id: "e-4", text: "Taaron bhari raat mein aasmaan ke neeche baith kar mustaqbil ki baatein karna", completed: false }
      ]
    },
    {
      id: "bkt-dreams",
      title: "Our Dreams",
      description: "Hamara aane wala mustaqbil jo hum ne mil kar sajana hai.",
      items: [
        { id: "d-1", text: "Apna ek pyara sa aashiyana banana jahan sirf sukoon aur mohabbat ho", completed: false },
        { id: "d-2", text: "Tumhari har bari kamyabi par sab se zor se taaliyan bajana", completed: false },
        { id: "d-3", text: "Hamesha ek doosre ki taaqat ban kar har toofan ka muqabla karna", completed: false },
        { id: "d-4", text: "Budhape mein baal safaid hone ke baad bhi wahi muskurahat ke saath dekhna", completed: false }
      ]
    },
    {
      id: "bkt-memories",
      title: "Core Memories",
      description: "Woh riwayatein jo hamare darmiyan hamesha zinda rahein gi.",
      items: [
        { id: "m-1", text: "Har anniversary par ek nayi tasveer lena", completed: true },
        { id: "m-2", text: "Saath mil kar apni favourite movie dekhna", completed: true },
        { id: "m-3", text: "Apni favourite yaadon ka scrapbook banana", completed: false },
        { id: "m-4", text: "Saath mil kar naye naye khwab poore karna", completed: true }
      ]
    }
  ] as BucketCategory[],

  // SECTION 14 — A MESSAGE FROM MY HEART (Roman Urdu)
  heartCapsule: {
    heading: "Mere Dil Ki Ek Khaas Baat",
    subheading: "Tumhari is pyari saalgirah par dil ki gehraiyon se band kiya gaya ek paigham.",
    body: "Mere pyaare Shehzadyyy,\n\nJab bhi tum ye paigham kholo, hamesha yaad rakhna ke tum meri zindagi ki sab se haseen nemat ho. Sirf aaj ke din nahi, balke har aam din, har dhalati shaam aur har naye saal mein mera dil tumhare liye utni hi be-panah mohabbat se dhadakta rahega.\n\nAllah tumhein hamesha sehat, lambi umar aur kamyabi ataa farmaye. Ameen.\n\nHappy Birthday, Meri Jaan! ❤️",
    signoff: "Hamesha tumhari, tumhari Miann ♡",
    sealText: "Break Seal & Read Message 💌"
  },

  // SECTION 16 — PHOTO BOOTH
  photoBooth: {
    title: "Hamara Pyara Photo Booth",
    subtitle: "Apni pasand ka romantic frame chuno aur hamari tasveeron ko hamesha ke liye mehfooz karo.",
    frameStyles: [
      { id: "classic", name: "Classic Polaroid", borderClass: "bg-white text-stone-900 border-stone-200" },
      { id: "vintage-film", name: "Vintage 35mm Film", borderClass: "bg-[#111] text-amber-100 border-amber-500/40" },
      { id: "crimson-velvet", name: "Crimson Velvet", borderClass: "bg-gradient-to-b from-[#21080E] to-[#120408] text-rose-100 border-[#FF3155]/50 shadow-[0_0_25px_rgba(255,49,85,0.3)]" },
      { id: "gold-filigree", name: "Golden Romance", borderClass: "bg-[#17080C] text-[#F3E5AB] border-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.35)]" }
    ],
    stickers: ["❤️", "✨", "Miann g", "Jann g", "Shehzadyyy", "Mera Bacha", "Us ♡", "🎂"]
  },

  // PAGE 07 / LOVE QUIZ — 5 Questions in Roman Urdu
  quiz: [
    {
      id: 1,
      question: "Meri sab se favourite cheez kya hai?",
      options: [
        { text: "Tumhare saath sukoon se baith kar chai peena aur baatein karna", isCorrect: true, reaction: "Waah mere Shehzadyyy! Tum toh apni Miann ko bohat achi tarah jaante ho! 😂❤️" },
        { text: "Loud parties mein jana jahan bohot shor ho", isCorrect: false, reaction: "Haye Allah! Chhay saal ho gaye aur abhi tak ye bhi nahi pata? 😭😂" },
        { text: "Phone par ghanton be-faida scroll karte rehna", isCorrect: false, reaction: "Galat jawab! Mujhe tumhare saath sukoon ki baatein pasand hain! 😜" }
      ]
    },
    {
      id: 2,
      question: "Jab main naraz hoti hoon toh tumhein kya karna chahiye?",
      options: [
        { text: "Pyaar se manana, favourite khana khilana aur ek lambi jappi dena", isCorrect: true, reaction: "Bilkul sahi! Aise hi manaya karo, meri jaan! ❤️" },
        { text: "Behs karna ke meri hi ghalti hai", isCorrect: false, reaction: "Khabardar! Behs ki toh phir gussa aur barh jaye ga! 😂" },
        { text: "Wait karna ke main khud hi theek ho jaoon", isCorrect: false, reaction: "Aisa kabhi mat sochna, Miann g! Manana zaroori hai! 🙈" }
      ]
    },
    {
      id: 3,
      question: "Mujhe sab se zyada kis cheez se khushi hoti hai?",
      options: [
        { text: "Tumhari pyari muskurahat aur tumhara saath dekh kar", isCorrect: true, reaction: "100% sach! Tumhari muskurahat hi meri khushi hai ♡" },
        { text: "Jab tum meri baat bina nakhre ke maan lo", isCorrect: false, reaction: "Yeh bhi acha hai, par tumhari muskurahat sab se pyari hai! 😄" },
        { text: "Jab tum ghalti tasleem kar lo", isCorrect: false, reaction: "Ghalti toh tumhari hoti hi hai, par tumhara saath zaroori hai! 😜" }
      ]
    },
    {
      id: 4,
      question: "Main tumse sab se zyada kya sunna pasand karti hoon?",
      options: [
        { text: "'Main hamesha tumhare saath hoon, meri jaan'", isCorrect: true, reaction: "Yeh sun kar dil ko jo sukoon milta hai, lafzon mein bayaan nahi ho sakta! 🥹❤️" },
        { text: "'Aaj tum jo chaho wohi mangwa lete hain'", isCorrect: false, reaction: "Khana acha hai, par tumhara pyaar sab se pehle hai! 🍕" },
        { text: "'Tum bilkul theek keh rahi thi'", isCorrect: false, reaction: "Theek toh main hamesha hoti hoon, par pyaar sunna pasand hai! 😂" }
      ]
    },
    {
      id: 5,
      question: "Hamari jori mein zyada shararti kaun hai? 😂",
      options: [
        { text: "Zaahir hai tum, Miann g! Mujh par toh bas ilzaam lagte hain!", isCorrect: true, reaction: "Hahaha bilkul sach! Sharartein tumhari aur shikayatein meri! 😂❤️" },
        { text: "Hum dono hi ek jaise hain", isCorrect: false, reaction: "Main bohot shareef hoon, saari shararatein tumhari hain! 😜" },
        { text: "Main zyada shararti hoon", isCorrect: false, reaction: "Acha ji? Apne aap ko safe kar rahe ho? Tum hi sab se barhe shararti ho! 😭" }
      ]
    }
  ] as QuizQuestion[],

  // Funny Teasing in Roman Urdu
  funnyTeasing: [
    { id: 1, setup: "Khane Ka Faisla", punchline: "45 minute lagte hain sochne mein kya khana hai, aur phir aakhir mein tumhara khana aadha main khati hoon! 🍕" },
    { id: 2, setup: "Hoodie Ka Qanoon", punchline: "Jo tumhara hai woh mera hai, aur jo mera hai woh toh mera hai hi! 🧥" },
    { id: 3, setup: "Dil Ki Telepathy", punchline: "Bina bole tum samajh jaate ho ke is waqt mujhe chai ya meetha chahiye! ☕" },
    { id: 4, setup: "Chhay Saal Ki Qaid", punchline: "Chhay saal ho gaye, ab tum hamesha ke liye mere ho, Shehzadyyy! ❤️" }
  ],

  // Smile Catcher in Roman Urdu
  smileCatcher: {
    scanningText: "Chehre ki muskurahat detect ki ja rahi hai...",
    detectedText: "PAKAD LIYA! TUM MUSKURA RAHE HO! 😂❤️",
    punchlineText: "Dekha? Mujhe pata tha yeh surprise dekh kar mere Miann g ke chehre par hansi aa jaye gi! 🥹❤️"
  },

  // Secret Heart Easter Egg Whisper in Roman Urdu
  secretHeartWhisper: "Tumne mera chupa hua paigham dhoond liya! Bas itna kehna tha: tum meri zindagi ke sab se pyare, sab se naik aur sab se khoobsurat insaan ho. Happy Birthday mere Shehzadyyy, I love you so much! ♡"
};
