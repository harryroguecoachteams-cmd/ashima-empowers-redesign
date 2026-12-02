/* =====================================================================
   ASHIMA EMPOWERS · SITE SETTINGS (v4)
   ---------------------------------------------------------------------
   The ONE file to change prices, payment links and contact details.
   Change only the text between the "quotes".
   ===================================================================== */

window.SITE = {

  whatsapp: "17787732459",               // digits only, with country code
  email: "support@ashimaempowers.com",

  // Hero video. Leave "" until Ashima has recorded it, then put the file path or URL here.
  vsl: "",

  // Live review count shown on the site (check Google before launch: old site said 80).
  reviews: "86",

  prices: {
    "question-10": "$39",     // One Question, 10 minutes
    "consult-30": "$99",      // A Few Questions, 30 minutes
    "consult-60": "$149",     // The Full Picture, 60 minutes
    "emergency-30": "$149",   // Emergency slot, 30 minutes, within 24 hours
    "inner-world": "$21",     // Empower Your Inner World, per month
    "vip-monthly": "$199"     // VIP Circle, per month
  },

  // Stripe Payment Links. If a link is "", that button opens WhatsApp with a ready message instead.
  links: {
    // NEEDS A NEW LINK: the old one-question link charges $27, the price is now $39.
    "question-10": "",
    "consult-30": "https://buy.stripe.com/6oUcN673r82O8vY1JNgEg0q",
    "consult-60": "https://buy.stripe.com/14A9AU5Znerc3bE3RVgEg0r",
    // NEEDS A NEW LINK: emergency slot, $149.
    "emergency-30": "",
    "inner-world": "https://buy.stripe.com/bJecN6evT2Iuh2ugEHgEg0t",
    "vip-monthly": "https://buy.stripe.com/6oUdRa9bz96Sh2u747gEg0s",
    "wa-free": "https://chat.whatsapp.com/G9WLwUiDfK6DKEwlAcjtLo",
    "google": "https://maps.google.com/?cid=10121313852043803730",
    "instagram": "https://www.instagram.com/ashima_empowers/"
  },

  // Words used in the WhatsApp message when a payment link above is empty.
  labels: {
    "question-10": "the 10-minute One Question call ($39)",
    "consult-30": "the 30-minute call ($99)",
    "consult-60": "the 60-minute call ($149)",
    "emergency-30": "an emergency slot ($149, within 24 hours)",
    "inner-world": "Empower Your Inner World ($21 a month)",
    "vip-monthly": "the VIP Circle ($199 a month)"
  }
};
