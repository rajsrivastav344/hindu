// src/data/epicsData.js

import shriRamImg from "../assets/characters/ramayan/shri-ram.jpg";
import mataSitaImg from "../assets/characters/ramayan/sita.jpg";
import hanumanImg from "../assets/characters/ramayan/hanuman.jpg";
import lakshmanaImg from "../assets/characters/ramayan/lakshman.jpg";
import ravanaImg from "../assets/characters/ramayan/ravan.jpg";
import vibhishanaImg from "../assets/characters/ramayan/vibhishan.jpg";
import sugrivaImg from "../assets/characters/ramayan/sugriv.jpg";
import jatayuImg from "../assets/characters/ramayan/jatayu.jpg";
import bharataImg from "../assets/characters/ramayan/bharat.jpg";
import kumbhakarnaImg from "../assets/characters/ramayan/kumbhkaran.png";
import meghnaadImg from "../assets/characters/ramayan/meghnath.png";
import vishwamitraImg from "../assets/characters/ramayan/vishwamitra.jpg";
import kaushalyaImg from "../assets/characters/ramayan/kaushalya.jpg";
import shabariImg from "../assets/characters/ramayan/shabri.jpg";
import angadImg from "../assets/characters/ramayan/angad.jpg";
import nalNilImg from "../assets/characters/ramayan/nal-neel.jpg";
import baliImg from "../assets/characters/ramayan/bali.jpg";
import marichaImg from "../assets/characters/ramayan/marich.jpg";
import shurpanakhaImg from "../assets/characters/ramayan/surpnakha.jpg";
import mandodariImg from "../assets/characters/ramayan/mandodri.png";
import dasharathaImg from "../assets/characters/ramayan/dashrath.jpg";
import kaikeyiImg from "../assets/characters/ramayan/kaikeyi.png";
import sampatiImg from "../assets/characters/ramayan/sampati.png";
import taraImg from "../assets/characters/ramayan/tara.png";
import agastyaImg from "../assets/characters/ramayan/agastya.jpg";
import lavKushImg from "../assets/characters/ramayan/lavkush.png";



import krishnaImg from "../assets/characters/mahabharat/krishna.jpg";
import arjunaImg from "../assets/characters/mahabharat/arjuna.png";
import bhimaImg from "../assets/characters/mahabharat/balram.jpg";
import yudhishthiraImg from "../assets/characters/mahabharat/yudhishtir.jpg";
import bhishmaImg from "../assets/characters/mahabharat/bhisma.jpg";
import dronacharyaImg from "../assets/characters/mahabharat/dronacharya.jpg";
import karnaImg from "../assets/characters/mahabharat/karn.png";
import duryodhanaImg from "../assets/characters/mahabharat/duryodhan.jpg";
import draupadiImg from "../assets/characters/mahabharat/draupadi.jpg";
import kuntiImg from "../assets/characters/mahabharat/kunti.png";
import abhimanyuImg from "../assets/characters/mahabharat/abhi.jpg";
import nakulaImg from "../assets/characters/mahabharat/nakul.png";
import sahadevaImg from "../assets/characters/mahabharat/shahdev.png";
import ashwatthamaImg from "../assets/characters/mahabharat/ashwasthama.png";
import viduraImg from "../assets/characters/mahabharat/vidur.png";
import gandhariImg from "../assets/characters/mahabharat/gandhari.png";
import shakuniImg from "../assets/characters/mahabharat/sakuni.png";
import dhritarashtraImg from "../assets/characters/mahabharat/dhritrastra.png";
import subhadraImg from "../assets/characters/mahabharat/subhadra.png";
import ghatotkachaImg from "../assets/characters/mahabharat/gatotkash.png";
import parashuramaImg from "../assets/characters/mahabharat/parsuram.png";

import shivaImg from "../assets/characters/dev/shiv.png"
import durgaImg from "../assets/characters/dev/durga.png"
import ganeshImg from "../assets/characters/dev/ganesh.png"
import vishnuImg from "../assets/characters/dev/vishnu.png"
import brahmaImg from "../assets/characters/dev/brahma.png"
import lakshmiImg from "../assets/characters/dev/laksmi.png"
import saraswatiImg from "../assets/characters/dev/saraswati.png"
import hanumanDevImg from "../assets/characters/dev/hanuman.png"
import kaliImg from "../assets/characters/dev/kali.png"

export const ramayanChars = [
  {
    name: "श्रीराम",
    nameEn: "Shri Ram",
    role: "मर्यादा पुरुषोत्तम — अयोध्या के राजा",
    emoji: "🏹",
    tag: "रघुकुल",
    badge: "ramayan",
    desc: "भगवान विष्णु के सातवें अवतार, अयोध्या के राजा दशरथ के ज्येष्ठ पुत्र।",
    fullDesc:
      "भगवान श्रीराम भगवान विष्णु के सातवें अवतार हैं। वे धर्म, सत्य और मर्यादा के प्रतीक माने जाते हैं। पिता के वचन की रक्षा हेतु उन्होंने 14 वर्ष का वनवास स्वीकार किया और रावण का वध कर धर्म की स्थापना की।",
    weapons: "कोदण्ड धनुष, दिव्य बाण",
    family:
      "पिता: दशरथ, माता: कौशल्या, पत्नी: सीता, भाई: लक्ष्मण, भरत, शत्रुघ्न",
    virtues: ["धर्म", "मर्यादा", "सत्य", "करुणा"],
    color: "#FF6F00",
    img: shriRamImg,
  },

  {
    name: "माता सीता",
    nameEn: "Mata Sita",
    role: "जनक-नन्दिनी — आदर्श पत्नी",
    emoji: "🌸",
    tag: "रघुकुल",
    badge: "ramayan",
    desc: "राजा जनक की पुत्री, श्रीराम की धर्मपत्नी।",
    fullDesc:
      "माता सीता को भूमिजा कहा जाता है क्योंकि वे धरती से प्रकट हुई थीं। वे त्याग, पवित्रता और धैर्य की प्रतिमूर्ति हैं। वनवास और लंका में रहते हुए भी उन्होंने अपने धर्म का पालन किया।",
    weapons: "सत्य और धैर्य",
    family: "पिता: जनक, माता: सुनैना, पति: श्रीराम, पुत्र: लव-कुश",
    virtues: ["पवित्रता", "त्याग", "सहनशीलता"],
    color: "#C2185B",
    img: mataSitaImg,
  },

  {
    name: "श्री हनुमान",
    nameEn: "Shri Hanuman",
    role: "वायुपुत्र — रामभक्त शिरोमणि",
    emoji: "🐒",
    tag: "वानर",
    badge: "ramayan",
    desc: "अतुलित बलधाम, श्रीराम के परम भक्त।",
    fullDesc:
      "हनुमानजी वायुदेव के पुत्र और भगवान शिव के अंशावतार माने जाते हैं। उन्होंने समुद्र लांघकर सीता माता की खोज की और लंका दहन कर रावण को चेतावनी दी।",
    weapons: "गदा, पर्वत, पुच्छ",
    family: "माता: अंजना, पिता: वायुदेव",
    virtues: ["भक्ति", "शक्ति", "सेवा", "ज्ञान"],
    color: "#FF6F00",
    img: hanumanImg,
  },

  {
    name: "लक्ष्मण",
    nameEn: "Lakshmana",
    role: "आदर्श अनुज — सेवाभावी भाई",
    emoji: "⚔️",
    tag: "रघुकुल",
    badge: "ramayan",
    desc: "श्रीराम के छोटे भाई, शेषनाग के अंशावतार।",
    fullDesc:
      "लक्ष्मण ने चौदह वर्षों तक श्रीराम और माता सीता की सेवा की। वे महान धनुर्धर और युद्धकुशल योद्धा थे। मेघनाद के वध में उनकी वीरता प्रसिद्ध है।",
    weapons: "धनुष-बाण, तलवार",
    family: "पिता: दशरथ, माता: सुमित्रा, पत्नी: उर्मिला",
    virtues: ["सेवा", "निष्ठा", "वीरता"],
    color: "#0277BD",
    img: lakshmanaImg,
  },

  {
    name: "रावण",
    nameEn: "Ravana",
    role: "लंकाधिपति — राक्षसराज",
    emoji: "👹",
    tag: "राक्षस",
    badge: "ramayan",
    desc: "दस सिर वाले लंका के राजा और महान शिवभक्त।",
    fullDesc:
      "रावण अत्यंत विद्वान और शिवभक्त था। उसने कठोर तपस्या से वरदान प्राप्त किए थे। परंतु अहंकार और अधर्म के कारण उसका अंत श्रीराम के हाथों हुआ।",
    weapons: "चंद्रहास तलवार, ब्रह्मास्त्र",
    family: "भाई: कुंभकर्ण, विभीषण; पत्नी: मंदोदरी",
    virtues: ["विद्वत्ता", "पराक्रम", "संगीतज्ञान"],
    color: "#6A1B9A",
    img: ravanaImg,
  },

  {
    name: "विभीषण",
    nameEn: "Vibhishana",
    role: "लंका का धर्मनिष्ठ राजकुमार",
    emoji: "🙏",
    tag: "राक्षस",
    badge: "ramayan",
    desc: "रावण के छोटे भाई, परम विष्णुभक्त।",
    fullDesc:
      "विभीषण ने सदैव धर्म का साथ दिया। उन्होंने रावण को सीता लौटाने की सलाह दी, परंतु रावण के न मानने पर वे श्रीराम की शरण में गए।",
    weapons: "धर्म और सत्य",
    family: "भाई: रावण, कुंभकर्ण",
    virtues: ["धर्मनिष्ठा", "सत्य", "भक्ति"],
    color: "#00695C",
    img: vibhishanaImg,
  },

  {
    name: "सुग्रीव",
    nameEn: "Sugriva",
    role: "किष्किन्धा के वानर राजा",
    emoji: "🐒",
    tag: "वानर",
    badge: "ramayan",
    desc: "श्रीराम के मित्र और वानर सेना के नेता।",
    fullDesc:
      "सुग्रीव ने श्रीराम से मित्रता कर सीता की खोज में सहायता की। बालि वध के बाद वे किष्किन्धा के राजा बने।",
    weapons: "गदा",
    family: "भाई: बालि, पत्नी: रुमा",
    virtues: ["मित्रता", "नेतृत्व", "वचनपालन"],
    color: "#FF6F00",
    img: sugrivaImg,
  },

  {
    name: "जटायु",
    nameEn: "Jatayu",
    role: "गिद्धराज — श्रीराम के मित्र",
    emoji: "🦅",
    tag: "देव",
    badge: "ramayan",
    desc: "सीता की रक्षा करते हुए वीरगति प्राप्त की।",
    fullDesc:
      "जटायु ने रावण से युद्ध कर माता सीता को बचाने का प्रयास किया। घायल अवस्था में उन्होंने श्रीराम को सीताहरण की सूचना दी।",
    weapons: "चोंच और पंजे",
    family: "भाई: संपाती",
    virtues: ["बलिदान", "साहस", "कर्तव्य"],
    color: "#FF8F00",
    img: jatayuImg,
  },

  {
    name: "भरत",
    nameEn: "Bharata",
    role: "आदर्श अनुज — श्रीराम के भाई",
    emoji: "👑",
    tag: "रघुकुल",
    badge: "ramayan",
    desc: "राम की पादुका रखकर राज्य चलाया।",
    fullDesc:
      "भरत ने श्रीराम के वनवास के दौरान उनकी पादुका सिंहासन पर रखकर अयोध्या का शासन चलाया। वे भाई-प्रेम और त्याग के प्रतीक हैं।",
    weapons: "धनुष-बाण",
    family: "माता: कैकेयी, पिता: दशरथ",
    virtues: ["त्याग", "भाई-प्रेम", "धर्म"],
    color: "#FF6F00",
    img: bharataImg,
  },

  {
    name: "कुंभकर्ण",
    nameEn: "Kumbhakarna",
    role: "लंका का महायोद्धा",
    emoji: "💪",
    tag: "राक्षस",
    badge: "ramayan",
    desc: "रावण का बलशाली भाई।",
    fullDesc:
      "कुंभकर्ण अपार शक्ति वाला योद्धा था। उसने रावण को समझाने का प्रयास किया, परंतु भाई धर्म निभाते हुए युद्ध में उतरा।",
    weapons: "गदा, भाला",
    family: "भाई: रावण, विभीषण",
    virtues: ["पराक्रम", "भाई-प्रेम"],
    color: "#6A1B9A",
    img: kumbhakarnaImg,
  },

  {
    name: "मेघनाद",
    nameEn: "Meghnaad",
    role: "इन्द्रजित — रावणपुत्र",
    emoji: "⚡",
    tag: "राक्षस",
    badge: "ramayan",
    desc: "नागपाश और ब्रह्मास्त्र का ज्ञाता।",
    fullDesc:
      "मेघनाद ने इन्द्र को पराजित किया था इसलिए उसे इन्द्रजित कहा गया। वह दिव्यास्त्रों का महान ज्ञाता था।",
    weapons: "नागपाश, ब्रह्मास्त्र",
    family: "पिता: रावण, माता: मंदोदरी",
    virtues: ["वीरता", "युद्धकौशल"],
    color: "#6A1B9A",
    img: meghnaadImg,
  },

  {
    name: "विश्वामित्र",
    nameEn: "Vishwamitra",
    role: "राजर्षि — श्रीराम के गुरु",
    emoji: "📿",
    tag: "ऋषि",
    badge: "ramayan",
    desc: "राम-लक्ष्मण को दिव्यास्त्र शिक्षा दी।",
    fullDesc:
      "विश्वामित्र पहले राजा थे, बाद में तपस्या द्वारा ब्रह्मर्षि बने। उन्होंने श्रीराम को अनेक दिव्यास्त्र प्रदान किए।",
    weapons: "दिव्यास्त्र",
    family: "शकुंतला के पिता",
    virtues: ["तप", "ज्ञान", "योगबल"],
    color: "#00695C",
    img: vishwamitraImg,
  },

  {
    name: "माँ कौशल्या",
    nameEn: "Mata Kaushalya",
    role: "श्रीराम की माता",
    emoji: "🌺",
    tag: "रघुकुल",
    badge: "ramayan",
    desc: "ममता और धैर्य की प्रतिमूर्ति।",
    fullDesc:
      "कौशल्या अयोध्या की पटरानी और श्रीराम की माता थीं। उन्होंने अत्यंत धैर्य और प्रेम से परिवार का पालन किया।",
    weapons: "आशीर्वाद",
    family: "पति: दशरथ, पुत्र: श्रीराम",
    virtues: ["ममता", "धैर्य", "भक्ति"],
    color: "#C2185B",
    img: kaushalyaImg,
  },

  {
    name: "शबरी",
    nameEn: "Shabari",
    role: "भील भक्तिन",
    emoji: "🙏",
    tag: "देव",
    badge: "ramayan",
    desc: "रामभक्ति की अद्भुत मिसाल।",
    fullDesc:
      "शबरी ने वर्षों तक श्रीराम की प्रतीक्षा की और प्रेमपूर्वक बेर खिलाए। उनकी भक्ति को भगवान ने स्वीकार किया।",
    weapons: "भक्ति",
    family: "गुरु: मतंग ऋषि",
    virtues: ["भक्ति", "प्रेम", "सेवा"],
    color: "#C2185B",
    img: shabariImg,
  },

  {
    name: "अंगद",
    nameEn: "Angad",
    role: "वालिपुत्र — वीर वानर",
    emoji: "💪",
    tag: "वानर",
    badge: "ramayan",
    desc: "रावण सभा में अपना पैर जमाने वाले वीर।",
    fullDesc:
      "अंगद बालि के पुत्र थे। वे श्रीराम की सेना के प्रमुख योद्धाओं में से एक थे और रावण की सभा में दूत बनकर गए।",
    weapons: "गदा",
    family: "पिता: बालि, माता: तारा",
    virtues: ["वीरता", "स्वाभिमान"],
    color: "#FF8F00",
    img: angadImg,
  },

  {
    name: "नल-नील",
    nameEn: "Nala-Nila",
    role: "रामसेतु निर्माता",
    emoji: "🌊",
    tag: "वानर",
    badge: "ramayan",
    desc: "समुद्र पर रामसेतु का निर्माण किया।",
    fullDesc:
      "नल और नील वानर सेना के कुशल अभियंता थे जिन्होंने समुद्र पर रामसेतु का निर्माण किया।",
    weapons: "शिल्पकला",
    family: "नल: विश्वकर्मा पुत्र",
    virtues: ["कुशलता", "निर्माण", "सेवा"],
    color: "#0277BD",
    img: nalNilImg,
  },

  {
    name: "बालि",
    nameEn: "Bali",
    role: "किष्किन्धा के वानर राजा",
    emoji: "🦁",
    tag: "वानर",
    badge: "ramayan",
    desc: "अतुलित बलशाली वानर योद्धा।",
    fullDesc:
      "बालि इन्द्रपुत्र और महान योद्धा थे। उन्हें वरदान था कि शत्रु का आधा बल उन्हें प्राप्त हो जाता था।",
    weapons: "गदा, बाहुबल",
    family: "भाई: सुग्रीव, पुत्र: अंगद",
    virtues: ["पराक्रम", "शक्ति"],
    color: "#FF8F00",
    img: baliImg,
  },

  {
    name: "मारीच",
    nameEn: "Maricha",
    role: "स्वर्णमृग",
    emoji: "🦌",
    tag: "राक्षस",
    badge: "ramayan",
    desc: "सीताहरण में सहायक मायावी राक्षस।",
    fullDesc:
      "मारीच ने स्वर्णमृग का रूप धारण कर श्रीराम को दूर ले जाने का षड्यंत्र रचा।",
    weapons: "माया",
    family: "माता: ताड़का",
    virtues: ["चतुरता"],
    color: "#6A1B9A",
    img: marichaImg,
  },

  {
    name: "शूर्पणखा",
    nameEn: "Shurpanakha",
    role: "रावण की बहन",
    emoji: "🔥",
    tag: "राक्षस",
    badge: "ramayan",
    desc: "सीताहरण की घटना का प्रमुख कारण।",
    fullDesc:
      "शूर्पणखा के अपमान के बाद उसने रावण को उकसाया जिससे सीताहरण की घटना हुई।",
    weapons: "राक्षसी माया",
    family: "भाई: रावण, कुंभकर्ण",
    virtues: ["दुस्साहस"],
    color: "#6A1B9A",
    img: shurpanakhaImg,
  },

  {
    name: "मंदोदरी",
    nameEn: "Mandodari",
    role: "रावण की रानी",
    emoji: "👸",
    tag: "राक्षस",
    badge: "ramayan",
    desc: "विदुषी और पतिव्रता रानी।",
    fullDesc:
      "मंदोदरी अत्यंत बुद्धिमान और धर्मपरायण थीं। उन्होंने रावण को कई बार सीता लौटाने की सलाह दी।",
    weapons: "नीतिज्ञान",
    family: "पति: रावण, पुत्र: मेघनाद",
    virtues: ["विवेक", "पतिव्रता"],
    color: "#C2185B",
    img: mandodariImg,
  },
];

export const mahabharatChars = [
  {
    name: "श्रीकृष्ण",
    nameEn: "Shri Krishna",
    role: "योगेश्वर — अर्जुन के सारथि और गुरु",
    emoji: "🪈",
    tag: "देव",
    badge: "mahabharat",
    desc: "भगवान विष्णु के आठवें अवतार।",
    fullDesc:
      "भगवान श्रीकृष्ण ने महाभारत में पाण्डवों का मार्गदर्शन किया और अर्जुन को भगवद्गीता का ज्ञान दिया।",
    weapons: "सुदर्शन चक्र, शंख",
    family: "पिता: वसुदेव, माता: देवकी",
    virtues: ["ज्ञान", "भक्ति", "योग"],
    color: "#0277BD",
    img: krishnaImg,
  },

  {
    name: "अर्जुन",
    nameEn: "Arjuna",
    role: "महान धनुर्धर पाण्डव",
    emoji: "🏹",
    tag: "पाण्डव",
    badge: "mahabharat",
    desc: "गाण्डीवधारी महान योद्धा।",
    fullDesc:
      "अर्जुन द्रोणाचार्य के प्रिय शिष्य और महाभारत के श्रेष्ठ धनुर्धर थे।",
    weapons: "गाण्डीव धनुष",
    family: "माता: कुन्ती",
    virtues: ["वीरता", "धैर्य"],
    color: "#0277BD",
    img: arjunaImg,
  },

  {
    name: "भीम",
    nameEn: "Bhima",
    role: "महाबली पाण्डव",
    emoji: "💪",
    tag: "पाण्डव",
    badge: "mahabharat",
    desc: "अतुलित बल वाले योद्धा।",
    fullDesc:
      "भीम वायुपुत्र थे और अपनी गदा युद्ध कला के लिए प्रसिद्ध थे।",
    weapons: "गदा",
    family: "माता: कुन्ती",
    virtues: ["बल", "साहस"],
    color: "#FF6F00",
    img: bhimaImg,
  },

  {
    name: "युधिष्ठिर",
    nameEn: "Yudhishthira",
    role: "धर्मराज",
    emoji: "⚖️",
    tag: "पाण्डव",
    badge: "mahabharat",
    desc: "सत्य और धर्म के प्रतीक।",
    fullDesc:
      "युधिष्ठिर पाण्डवों के ज्येष्ठ भाई थे और धर्मपालन के लिए प्रसिद्ध थे।",
    weapons: "भाला",
    family: "माता: कुन्ती",
    virtues: ["धर्म", "सत्य"],
    color: "#FF8F00",
    img: yudhishthiraImg,
  },

  {
    name: "भीष्म",
    nameEn: "Bhishma",
    role: "भीष्म पितामह",
    emoji: "👴",
    tag: "गुरु",
    badge: "mahabharat",
    desc: "प्रतिज्ञा और त्याग के प्रतीक।",
    fullDesc:
      "भीष्म ने आजीवन ब्रह्मचर्य की प्रतिज्ञा ली और हस्तिनापुर की रक्षा की।",
    weapons: "धनुष-बाण",
    family: "पिता: शांतनु",
    virtues: ["त्याग", "प्रतिज्ञा"],
    color: "#5D4037",
    img: bhishmaImg,
  },

  {
    name: "द्रोणाचार्य",
    nameEn: "Dronacharya",
    role: "शस्त्र गुरु",
    emoji: "🎯",
    tag: "गुरु",
    badge: "mahabharat",
    desc: "कौरव और पाण्डवों के गुरु।",
    fullDesc:
      "द्रोणाचार्य ने अर्जुन सहित सभी राजकुमारों को युद्ध शिक्षा दी।",
    weapons: "ब्रह्मास्त्र",
    family: "पुत्र: अश्वत्थामा",
    virtues: ["ज्ञान", "अनुशासन"],
    color: "#5D4037",
    img: dronacharyaImg,
  },

  {
    name: "कर्ण",
    nameEn: "Karna",
    role: "दानवीर सूर्यपुत्र",
    emoji: "☀️",
    tag: "कौरव",
    badge: "mahabharat",
    desc: "दान और मित्रता के प्रतीक।",
    fullDesc:
      "कर्ण महान योद्धा और दुर्योधन के परम मित्र थे।",
    weapons: "विजय धनुष",
    family: "माता: कुन्ती",
    virtues: ["दानवीरता", "साहस"],
    color: "#FF8F00",
    img: karnaImg,
  },

  {
    name: "दुर्योधन",
    nameEn: "Duryodhana",
    role: "कौरवों का नेता",
    emoji: "👑",
    tag: "कौरव",
    badge: "mahabharat",
    desc: "महाभारत युद्ध का प्रमुख पात्र।",
    fullDesc:
      "दुर्योधन धृतराष्ट्र का ज्येष्ठ पुत्र और कौरवों का नेता था।",
    weapons: "गदा",
    family: "पिता: धृतराष्ट्र",
    virtues: ["मित्रता"],
    color: "#6A1B9A",
    img: duryodhanaImg,
  },

  {
    name: "द्रौपदी",
    nameEn: "Draupadi",
    role: "पाण्डवों की पत्नी",
    emoji: "🌺",
    tag: "स्त्री",
    badge: "mahabharat",
    desc: "अग्नि से उत्पन्न राजकुमारी।",
    fullDesc:
      "द्रौपदी पाँचों पाण्डवों की पत्नी थीं और न्याय की प्रतीक मानी जाती हैं।",
    weapons: "आत्मबल",
    family: "पिता: द्रुपद",
    virtues: ["साहस", "स्वाभिमान"],
    color: "#C2185B",
    img: draupadiImg,
  },

  {
    name: "कुन्ती",
    nameEn: "Kunti",
    role: "पाण्डवों की माता",
    emoji: "🌹",
    tag: "स्त्री",
    badge: "mahabharat",
    desc: "पाँच पाण्डवों की माता।",
    fullDesc:
      "कुन्ती ने कठिन परिस्थितियों में पाण्डवों का पालन-पोषण किया।",
    weapons: "मातृशक्ति",
    family: "पति: पाण्डु",
    virtues: ["त्याग", "धैर्य"],
    color: "#C2185B",
    img: kuntiImg,
  },

  {
    name: "अभिमन्यु",
    nameEn: "Abhimanyu",
    role: "चक्रव्यूह भेदी वीर",
    emoji: "⭐",
    tag: "पाण्डव",
    badge: "mahabharat",
    desc: "अर्जुन और सुभद्रा के पुत्र।",
    fullDesc:
      "अभिमन्यु ने कम आयु में ही चक्रव्यूह भेदन कर महान वीरता दिखाई।",
    weapons: "धनुष-बाण",
    family: "पिता: अर्जुन, माता: सुभद्रा",
    virtues: ["वीरता", "बलिदान"],
    color: "#0277BD",
    img: abhimanyuImg,
  },

  {
    name: "नकुल",
    nameEn: "Nakula",
    role: "अश्वविद्या विशेषज्ञ",
    emoji: "🐎",
    tag: "पाण्डव",
    badge: "mahabharat",
    desc: "सुंदर और कुशल योद्धा।",
    fullDesc:
      "नकुल घोड़ों की देखभाल और युद्धकला में निपुण थे।",
    weapons: "तलवार",
    family: "माता: माद्री",
    virtues: ["सौंदर्य", "निष्ठा"],
    color: "#00897B",
    img: nakulaImg,
  },

  {
    name: "सहदेव",
    nameEn: "Sahadeva",
    role: "ज्ञानी पाण्डव",
    emoji: "📚",
    tag: "पाण्डव",
    badge: "mahabharat",
    desc: "ज्योतिष और नीति के ज्ञाता।",
    fullDesc:
      "सहदेव भविष्यज्ञान और नीति में अत्यंत कुशल थे।",
    weapons: "तलवार",
    family: "माता: माद्री",
    virtues: ["ज्ञान", "धैर्य"],
    color: "#00796B",
    img: sahadevaImg,
  },

  {
    name: "अश्वत्थामा",
    nameEn: "Ashwatthama",
    role: "द्रोणपुत्र",
    emoji: "🔥",
    tag: "कौरव",
    badge: "mahabharat",
    desc: "महाभारत का अमर योद्धा।",
    fullDesc:
      "अश्वत्थामा द्रोणाचार्य के पुत्र थे जिन्हें अमरता का शाप मिला।",
    weapons: "नारायणास्त्र",
    family: "पिता: द्रोणाचार्य",
    virtues: ["पराक्रम"],
    color: "#8E24AA",
    img: ashwatthamaImg,
  },

  {
    name: "विदुर",
    nameEn: "Vidura",
    role: "नीतिज्ञ महामंत्री",
    emoji: "📜",
    tag: "गुरु",
    badge: "mahabharat",
    desc: "धर्म और नीति के ज्ञाता।",
    fullDesc:
      "विदुर की विदुर नीति आज भी प्रसिद्ध है।",
    weapons: "बुद्धि",
    family: "भाई: धृतराष्ट्र, पाण्डु",
    virtues: ["नीति", "धर्म"],
    color: "#6D4C41",
    img: viduraImg,
  },

  {
    name: "गांधारी",
    nameEn: "Gandhari",
    role: "कौरवमाता",
    emoji: "🕊️",
    tag: "स्त्री",
    badge: "mahabharat",
    desc: "सौ कौरवों की माता।",
    fullDesc:
      "गांधारी ने पति के अंधत्व को साझा करने हेतु स्वयं आँखों पर पट्टी बाँधी।",
    weapons: "तपस्या",
    family: "पति: धृतराष्ट्र",
    virtues: ["त्याग", "धैर्य"],
    color: "#AD1457",
    img: gandhariImg,
  },

  {
    name: "शकुनि",
    nameEn: "Shakuni",
    role: "कपटनीति का मास्टर",
    emoji: "🎲",
    tag: "कौरव",
    badge: "mahabharat",
    desc: "दुर्योधन का मामा।",
    fullDesc:
      "शकुनि ने छल और पासों के खेल से महाभारत संघर्ष को बढ़ाया।",
    weapons: "पासे",
    family: "बहन: गांधारी",
    virtues: ["चतुराई"],
    color: "#4A148C",
    img: shakuniImg,
  },

  {
    name: "धृतराष्ट्र",
    nameEn: "Dhritarashtra",
    role: "हस्तिनापुर के राजा",
    emoji: "👑",
    tag: "कौरव",
    badge: "mahabharat",
    desc: "कौरवों के पिता।",
    fullDesc:
      "धृतराष्ट्र नेत्रहीन होने के बावजूद हस्तिनापुर के राजा बने।",
    weapons: "राजसत्ता",
    family: "पत्नी: गांधारी",
    virtues: ["सहनशीलता"],
    color: "#5E35B1",
    img: dhritarashtraImg,
  },

  {
    name: "सुभद्रा",
    nameEn: "Subhadra",
    role: "कृष्ण की बहन",
    emoji: "🌼",
    tag: "स्त्री",
    badge: "mahabharat",
    desc: "अर्जुन की पत्नी।",
    fullDesc:
      "सुभद्रा श्रीकृष्ण की बहन और अभिमन्यु की माता थीं।",
    weapons: "ममता",
    family: "पति: अर्जुन",
    virtues: ["प्रेम"],
    color: "#EC407A",
    img: subhadraImg,
  },

  {
    name: "घटोत्कच",
    nameEn: "Ghatotkacha",
    role: "राक्षसवीर",
    emoji: "⚡",
    tag: "पाण्डव",
    badge: "mahabharat",
    desc: "भीम और हिडिम्बा के पुत्र।",
    fullDesc:
      "घटोत्कच ने महाभारत युद्ध में महान बलिदान दिया।",
    weapons: "माया युद्ध",
    family: "पिता: भीम",
    virtues: ["बलिदान", "वीरता"],
    color: "#EF6C00",
    img: ghatotkachaImg,
  },

  {
    name: "परशुराम",
    nameEn: "Parashurama",
    role: "भगवान विष्णु का अवतार",
    emoji: "🪓",
    tag: "गुरु",
    badge: "mahabharat",
    desc: "महान तपस्वी और योद्धा।",
    fullDesc:
      "परशुराम भगवान विष्णु के छठे अवतार और महान गुरु थे।",
    weapons: "परशु",
    family: "पिता: जमदग्नि",
    virtues: ["तप", "ज्ञान"],
    color: "#D84315",
    img: parashuramaImg,
  },
];

export const devChars = [
  {
    name: "भगवान शिव", nameEn: "Bhagwan Shiva", role: "महादेव — त्रिदेव में संहारक",
    emoji: "🔱", tag: "देव", badge: "dev",
    img: shivaImg,
    desc: "त्रिदेव के तृतीय, कैलाश के स्वामी।",
    fullDesc: "भगवान शिव ब्रह्मा-विष्णु-महेश की त्रिमूर्ति में तृतीय हैं।",
    weapons: "त्रिशूल, डमरू, पिनाकधनुष", family: "पत्नी: पार्वती, पुत्र: गणेश-कार्तिकेय",
    virtues: ["वैराग्य", "करुणा", "कल्याण"],
    color: "#5D4037"
  },
  {
    name: "भगवती दुर्गा", nameEn: "Bhagwati Durga", role: "आदिशक्ति — महिषासुर मर्दिनी",
    emoji: "⚡", tag: "देव", badge: "dev",
    img: durgaImg,
    desc: "नौ दिव्य रूपों में प्रकट होने वाली आदिशक्ति।",
    fullDesc: "भगवती दुर्गा आदिशक्ति का प्रमुख रूप हैं।",
    weapons: "त्रिशूल, चक्र, तलवार आदि", family: "पति: शिव",
    virtues: ["शक्ति", "संरक्षण", "न्याय"],
    color: "#C2185B"
  },
  {
    name: "भगवान गणेश", nameEn: "Bhagwan Ganesha", role: "विघ्नहर्ता — प्रथम पूज्य",
    emoji: "🐘", tag: "देव", badge: "dev",
    img: ganeshImg,
    desc: "शिव-पार्वती के पुत्र, हर शुभ कार्य में सर्वप्रथम पूजे जाते हैं।",
    fullDesc: "गणेशजी शिव और पार्वती के पुत्र हैं।",
    weapons: "परशु, अंकुश, मोदक", family: "पिता: शिव, माता: पार्वती",
    virtues: ["बुद्धि", "विवेक", "मंगल"],
    color: "#FF8F00"
  },
  {
    name: "भगवान विष्णु", nameEn: "Bhagwan Vishnu", role: "पालनहार — त्रिदेव में पोषक",
    emoji: "🌀", tag: "देव", badge: "dev",
    img: vishnuImg,
    desc: "त्रिदेव के द्वितीय, राम और कृष्ण के रूप में अवतार लिए।",
    fullDesc: "भगवान विष्णु ब्रह्मांड के पालनहार हैं।",
    weapons: "सुदर्शन चक्र, कौमोदकी गदा", family: "पत्नी: लक्ष्मी",
    virtues: ["पालन", "रक्षा", "करुणा"],
    color: "#0277BD"
  },
  {
    name: "भगवान ब्रह्मा", nameEn: "Bhagwan Brahma", role: "सृष्टिकर्ता — त्रिदेव में रचयिता",
    emoji: "🌸", tag: "देव", badge: "dev",
    img: brahmaImg,
    desc: "ब्रह्मांड की सृष्टि करने वाले, चार मुख वाले देवता।",
    fullDesc: "भगवान ब्रह्मा त्रिमूर्ति के प्रथम हैं और विश्व की रचना करते हैं।",
    weapons: "ब्रह्मास्त्र, कमंडलु, वेद", family: "पत्नी: सरस्वती",
    virtues: ["ज्ञान", "सृजन", "विश्वकर्मा"],
    color: "#FF5722"
  },
  {
    name: "भगवती लक्ष्मी", nameEn: "Bhagwati Lakshmi", role: "ऐश्वर्य की देवी — विष्णुपत्नी",
    emoji: "🌺", tag: "देव", badge: "dev",
    img: lakshmiImg,
    desc: "धन, समृद्धि और सौभाग्य की देवी।",
    fullDesc: "भगवती लक्ष्मी विष्णु की पत्नी हैं और हर विष्णु अवतार के साथ प्रकट होती हैं।",
    weapons: "कमल, स्वर्ण मुद्रा", family: "पति: विष्णु",
    virtues: ["समृद्धि", "सौंदर्य", "कृपा"],
    color: "#E91E63"
  },
  {
    name: "भगवती सरस्वती", nameEn: "Bhagwati Saraswati", role: "विद्या की देवी — ज्ञान की अधिष्ठात्री",
    emoji: "📖", tag: "देव", badge: "dev",
    img: saraswatiImg,
    desc: "संगीत, विद्या, कला और ज्ञान की देवी।",
    fullDesc: "भगवती सरस्वती ब्रह्मा की पत्नी हैं और वीणा वादन के लिए प्रसिद्ध हैं।",
    weapons: "वीणा, पुस्तक, माला", family: "पति: ब्रह्मा",
    virtues: ["ज्ञान", "बुद्धि", "संगीत"],
    color: "#1565C0"
  },
  {
    name: "भगवान हनुमान", nameEn: "Bhagwan Hanuman", role: "भक्तों के भक्त — रामभक्त",
    emoji: "🙏", tag: "देव", badge: "dev",
    img: hanumanDevImg,
    desc: "राम के परम भक्त, बल और भक्ति के प्रतीक।",
    fullDesc: "हनुमानजी शिव के अंश हैं और रामायण के महान वीर हैं।",
    weapons: "गदा, पर्वत", family: "पिता: पवनदेव, माता: अंजना",
    virtues: ["भक्ति", "बल", "निष्ठा"],
    color: "#FF9800"
  },
 
  {
    name: "भगवती काली", nameEn: "Bhagwati Kali", role: "कालरात्रि — अंधकार की नाशक",
    emoji: "🖤", tag: "देव", badge: "dev",
    img: kaliImg,
    desc: "दुर्गा का उग्र रूप, राक्षसों का संहार करने वाली।",
    fullDesc: "भगवती काली समय और मृत्यु की देवी हैं तथा भक्तों की रक्षा करती हैं।",
    weapons: "खड्ग, खप्पर, त्रिशूल", family: "पति: शिव",
    virtues: ["संहार", "रक्षा", "मुक्ति"],
    color: "#212121"
  }
];
export const shloks = [
  {
    text: "मनोजवं मारुततुल्यवेगं\nजितेन्द्रियं बुद्धिमतां वरिष्ठम्।\nवातात्मजं वानरयूथमुख्यं\nश्रीरामदूतं शरणं प्रपद्ये॥",
    meaning: "जो मन की गति से चलते हैं, वायु के समान वेग वाले हैं... उन हनुमानजी की मैं शरण लेता हूँ।",
    source: "हनुमान स्तोत्र — रामायण", epic: "रामायण"
  },
  {
    text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    meaning: "कर्म करने में ही तुम्हारा अधिकार है, फल में नहीं।",
    source: "भगवद्गीता — अध्याय २, श्लोक ४७", epic: "महाभारत"
  },
  {
    text: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः॥",
    meaning: "सभी धर्मों को छोड़कर केवल मेरी शरण में आओ।",
    source: "भगवद्गीता — अध्याय १८, श्लोक ६६", epic: "महाभारत"
  },
  {
  text: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥",
  meaning: "हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं अवतार लेता हूँ।",
  source: "भगवद्गीता — अध्याय ४, श्लोक ७",
  epic: "महाभारत"
},
{
  text: "वासांसि जीर्णानि यथा विहाय\nनवानि गृह्णाति नरोऽपराणि।\nतथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही॥",
  meaning: "जैसे मनुष्य पुराने वस्त्र त्यागकर नए धारण करता है, वैसे ही आत्मा पुराने शरीर त्यागकर नया शरीर धारण करती है।",
  source: "भगवद्गीता — अध्याय २, श्लोक २२",
  epic: "महाभारत"
},
{
  text: "न जायते म्रियते वा कदाचित्\nनायं भूत्वा भविता वा न भूयः।",
  meaning: "आत्मा न कभी जन्म लेती है और न कभी मरती है।",
  source: "भगवद्गीता — अध्याय २, श्लोक २०",
  epic: "महाभारत"
},
{
  text: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥",
  meaning: "मनुष्य स्वयं अपना उद्धार करे, स्वयं को गिराए नहीं।",
  source: "भगवद्गीता — अध्याय ६, श्लोक ५",
  epic: "महाभारत"
},
{
  text: "श्रद्धावान् लभते ज्ञानं तत्परः संयतेन्द्रियः।",
  meaning: "श्रद्धावान और इन्द्रियों को वश में रखने वाला व्यक्ति ज्ञान प्राप्त करता है।",
  source: "भगवद्गीता — अध्याय ४, श्लोक ३९",
  epic: "महाभारत"
},
{
  text: "जटाटवीगलज्जलप्रवाहपावितस्थले\nगलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम्॥",
  meaning: "जिनकी जटाओं से बहता जल पवित्र करता है, और जिनके गले में विशाल सर्पों की माला सुशोभित है।",
  source: "शिव ताण्डव स्तोत्र — श्लोक १",
  epic: "शिव पुराण"
},
{
  text: "जटाकटाहसम्भ्रमभ्रमन्निलिम्पनिर्झरी\nविलोलवीचिवल्लरी विराजमानमूर्धनि॥",
  meaning: "जिनके मस्तक पर जटाओं में देवगंगा की लहरें शोभायमान हैं।",
  source: "शिव ताण्डव स्तोत्र — श्लोक २",
  epic: "शिव पुराण"
},
{
  text: "धराधरेन्द्रनन्दिनीविलासबन्धुबन्धुर\nस्फुरद्दिगन्तसन्ततिप्रमोदमानमानसे॥",
  meaning: "जिनका मन पार्वतीजी के साथ आनंदमय लीला में रमण करता है।",
  source: "शिव ताण्डव स्तोत्र — श्लोक ३",
  epic: "शिव पुराण"
},
{
  text: "करचरणकृतं वाक्कायजं कर्मजं वा\nश्रवणनयनजं वा मानसं वापराधम्॥",
  meaning: "हाथ-पैर, वाणी, शरीर, मन या इन्द्रियों से हुए सभी अपराध क्षमा करें।",
  source: "शिव क्षमा प्रार्थना स्तोत्र",
  epic: "शिव पुराण"
},
{
  text: "त्वमेव माता च पिता त्वमेव\nत्वमेव बन्धुश्च सखा त्वमेव॥",
  meaning: "आप ही मेरे माता-पिता, बंधु और मित्र हैं।",
  source: "गुरु स्तोत्र",
  epic: "सनातन स्तोत्र"
},


  {
    text: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥",
    meaning: "हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं स्वयं को प्रकट करता हूँ।",
    source: "भगवद्गीता — अध्याय ४, श्लोक ७", epic: "महाभारत"
  },
  {
    text: "परित्राणाय साधूनां विनाशाय च दुष्कृताम्।\nधर्मसंस्थापनार्थाय सम्भवामि युगे युगे॥",
    meaning: "साधुओं की रक्षा के लिए, दुष्टों के विनाश के लिए और धर्म की स्थापना के लिए मैं युग-युग में अवतरित होता हूँ।",
    source: "भगवद्गीता — अध्याय ४, श्लोक ८", epic: "महाभारत"
  },
  {
    text: "नैनं छिन्दन्ति शस्त्राणि नैनं दहति पावकः।\nन चैनं क्लेदयन्त्यापो न शोषयति मारुतः॥",
    meaning: "इस आत्मा को शस्त्र काट नहीं सकते, अग्नि जला नहीं सकती, जल गला नहीं सकता और वायु सुखा नहीं सकती।",
    source: "भगवद्गीता — अध्याय २, श्लोक २३", epic: "महाभारत"
  },
  {
    text: "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि।\nतथा शरीराणि विहाय जीर्णा-न्यन्यानि संयाति नवानि देही॥",
    meaning: "जैसे मनुष्य पुराने वस्त्र उतारकर नए वस्त्र धारण करता है, वैसे ही आत्मा पुराने शरीर को त्यागकर नए शरीर में प्रवेश करती है।",
    source: "भगवद्गीता — अध्याय २, श्लोक २२", epic: "महाभारत"
  },
  {
    text: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥",
    meaning: "हे धनंजय! आसक्ति को त्यागकर, सिद्धि-असिद्धि में समान भाव रखते हुए योगस्थ होकर कर्म करो — यही समत्व योग है।",
    source: "भगवद्गीता — अध्याय २, श्लोक ४८", epic: "महाभारत"
  },
  {
    text: "श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्।\nस्वधर्मे निधनं श्रेयः परधर्मो भयावहः॥",
    meaning: "दूसरे के धर्म को अच्छी तरह निभाने से अपना धर्म — भले ही कम गुणों वाला हो — श्रेष्ठ है। अपने धर्म में मृत्यु भी कल्याणकारी है, परधर्म भयावह है।",
    source: "भगवद्गीता — अध्याय ३, श्लोक ३५", epic: "महाभारत"
  },
  {
    text: "अहं सर्वस्य प्रभवो मत्तः सर्वं प्रवर्तते।\nइति मत्वा भजन्ते मां बुधा भावसमन्विताः॥",
    meaning: "मैं ही सबका उद्गम हूँ, मुझसे ही सब कुछ प्रवृत्त होता है — ऐसा जानकर श्रद्धासंपन्न ज्ञानीजन मुझे ही भजते हैं।",
    source: "भगवद्गीता — अध्याय १०, श्लोक ८", epic: "महाभारत"
  },
  {
    text: "मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु।\nमामेवैष्यसि युक्त्वैवमात्मानं मत्परायणः॥",
    meaning: "मुझमें मन लगाओ, मेरे भक्त बनो, मेरी पूजा करो, मुझे नमस्कार करो — इस प्रकार मुझमें समर्पित होकर तुम मुझे ही प्राप्त होगे।",
    source: "भगवद्गीता — अध्याय ९, श्लोक ३४", epic: "महाभारत"
  },
  {
    text: "समोऽहं सर्वभूतेषु न मे द्वेष्योऽस्ति न प्रियः।\nये भजन्ति तु मां भक्त्या मयि ते तेषु चाप्यहम्॥",
    meaning: "मैं सभी प्राणियों में समान हूँ, न कोई मुझे प्रिय है न अप्रिय। परंतु जो मुझे भक्ति से भजते हैं, वे मुझमें हैं और मैं उनमें हूँ।",
    source: "भगवद्गीता — अध्याय ९, श्लोक २९", epic: "महाभारत"
  },
  {
    text: "असक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः।\nकर्म ब्रह्मोद्भवं विद्धि ब्रह्माक्षरसमुद्भवम्॥",
    meaning: "आसक्ति रहित होकर कर्म करने वाला मनुष्य परम को प्राप्त होता है। कर्म को ब्रह्म से उत्पन्न और ब्रह्म को अक्षर से उत्पन्न जानो।",
    source: "भगवद्गीता — अध्याय ३, श्लोक १९", epic: "महाभारत"
  },
  {
    text: "ज्ञानं ते ऽहं सविज्ञानमिदं वक्ष्याम्यशेषतः।\nयज्ज्ञात्वा नेह भूयोऽन्यज्ज्ञातव्यमवशिष्यते॥",
    meaning: "मैं तुम्हें विज्ञान सहित इस ज्ञान को पूर्णतः बताऊँगा, जिसे जान लेने पर इस संसार में फिर कुछ भी जानना शेष नहीं रहता।",
    source: "भगवद्गीता — अध्याय ७, श्लोक २", epic: "महाभारत"
  }
];
export const defaultData = {
  ramayanChars: ramayanChars || [],
  mahabharatChars: mahabharatChars || [],
  devChars: devChars || [],
  shloks: shloks || []
};