const ccBySa4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const ccBy2 = "https://creativecommons.org/licenses/by/2.0/";
const cc0 = "https://creativecommons.org/publicdomain/zero/1.0/";

export const pageHeroPhotos = {
  parliament: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/The_Parliament_of_the_Republic_of_Uganda.jpg/1280px-The_Parliament_of_the_Republic_of_Uganda.jpg",
    alt: "The Parliament of the Republic of Uganda in Kampala",
    caption: "Parliament of the Republic of Uganda",
    credit: "DitektivUg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Parliament_of_the_Republic_of_Uganda.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa4
  },
  supremeCourt: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Uganda_Supreme_court_building_in_Kampala_03.jpg/1280px-Uganda_Supreme_court_building_in_Kampala_03.jpg",
    alt: "The Supreme Court building in Kampala",
    caption: "Supreme Court of Uganda",
    credit: "Geossegawa",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Uganda_Supreme_court_building_in_Kampala_03.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa4
  },
  highCourt: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/HIGH_COURT_OF_UGANDA.jpg/1280px-HIGH_COURT_OF_UGANDA.jpg",
    alt: "The High Court building in Kampala",
    caption: "High Court of Uganda",
    credit: "Alvinategyeka",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:HIGH_COURT_OF_UGANDA.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa4
  },
  coffeeFarmers: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Coffee_Farmers.jpg/1280px-Coffee_Farmers.jpg",
    alt: "Ugandan coffee farmers harvesting their crop",
    caption: "Coffee farmers in Uganda",
    credit: "Yesua Aliki Uriah",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Coffee_Farmers.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa4
  },
  coffeePlantation: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Coffee_and_banana_plantation_in_Uganda.jpg/1280px-Coffee_and_banana_plantation_in_Uganda.jpg",
    alt: "A mixed coffee and banana plantation in Uganda",
    caption: "Coffee and banana farming in Uganda",
    credit: "Kateregga1",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Coffee_and_banana_plantation_in_Uganda.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa4
  },
  schools: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/School_Children_%2826147059119%29.jpg/1280px-School_Children_%2826147059119%29.jpg",
    alt: "Ugandan school children attending a public health ministerial meeting in Kampala",
    caption: "School children in Kampala",
    credit: "CDC Global",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:School_Children_(26147059119).jpg",
    license: "CC BY 2.0",
    licenseUrl: ccBy2
  },
  hospital: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Victoria_Hospital.jpg/1280px-Victoria_Hospital.jpg",
    alt: "Victoria Hospital building in Bukoto, Kampala",
    caption: "Victoria Hospital, Kampala",
    credit: "Ssemmanda will",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Victoria_Hospital.jpg",
    license: "CC0 1.0",
    licenseUrl: cc0
  },
  mediaPress: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Closing_Press_Conference_%2837948353651%29.jpg/1280px-Closing_Press_Conference_%2837948353651%29.jpg",
    alt: "Ugandan officials and international representatives at a closing press conference in Kampala",
    caption: "Global Health Security Agenda closing press conference",
    credit: "CDC Global · original photo credit L. Kgoadi / AF Media Hub",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Closing_Press_Conference_(37948353651).jpg",
    license: "CC BY 2.0",
    licenseUrl: ccBy2
  }
};

export const pageHeroPhotoByRoute = {
  "/about-uganda": "coffeePlantation",
  "/the-government": "parliament",
  "/the-government/institutional-atlas": "highCourt",
  "/the-government/cabinet": "mediaPress",
  "/the-government/constitution": "highCourt",
  "/the-government/assented-bills": "parliament",
  "/the-government/judiciary": "supremeCourt",
  "/the-government/legislature": "parliament",
  "/national-priorities": "coffeeFarmers",
  "/presidential-initiatives": "coffeePlantation",
  "/media-centre": "mediaPress",
  "/media-centre/news": "mediaPress",
  "/media-centre/speeches": "mediaPress",
  "/media-centre/presidential-statements": "mediaPress",
  "/media-centre/press-releases": "mediaPress",
  "/public-information": "schools",
  "/public-information/documents": "parliament",
  "/contact-us": "hospital",
  "/contact-us/protocol": "mediaPress",
  "/client-charter": "schools",
  "/service-delivery-standards": "hospital",
  "/strategic-development-plan": "coffeeFarmers",
  "/state-house-anti-corruption-unit": "supremeCourt",
  "/faqs": "highCourt",
  "/sitemap": "parliament",
  "/search": "parliament",
  "/legal/privacy": "hospital",
  "/legal/terms": "highCourt",
  "/legal/cookies": "hospital",
  "/legal/accessibility": "schools",
  "/legal/copyright": "parliament",
  "/legal/disclaimer": "highCourt",
  "/legal/data-protection": "hospital",
  "/legal/verify-official-site": "parliament"
};
