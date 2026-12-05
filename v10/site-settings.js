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
    "emergency-30": "$149",   // Emergency slot, 30 minutes, within 24 to 72 hours (subject to availability)
    "inner-world": "$21",     // Empower Your Inner World, per month
    "vip-monthly": "$199",    // VIP Circle, per month
    "india-30": "₹7,100"     // 30 minutes, only for people living in India (4 Dec call)
  },

  // Stripe Payment Links. If a link is "", that button opens WhatsApp with a ready message instead.
  links: {
    "question-10": "https://buy.stripe.com/bJe3cwevT3MybIa2NRgEg0v",     // $39, made 5 Dec (the old $27 link stays for the old site)
    "consult-30": "https://buy.stripe.com/6oUcN673r82O8vY1JNgEg0q",
    "consult-60": "https://buy.stripe.com/14A9AU5Znerc3bE3RVgEg0r",
    "emergency-30": "https://buy.stripe.com/bJe3cw2Nb96S13w2NRgEg0h",    // her existing "Emergency 1:1 With Ashima", $149 incl. tax
    "inner-world": "https://buy.stripe.com/bJecN6evT2Iuh2ugEHgEg0t",
    "vip-monthly": "https://buy.stripe.com/6oUdRa9bz96Sh2u747gEg0s",
    // 45-minute coaching reading, $99, only for coaching applicants (the form sends them here). Made 5 Dec.
    "coach-reading-45": "https://buy.stripe.com/aFadRafzXaaWeUmewzgEg0u",
    "india-30": "https://buy.stripe.com/28EeVeafD0Am8vYagjgEg0w",        // Rs 7,100 INR, tax included. Made 5 Dec.
    // Pay page (pay.html): the client types the agreed amount, USD $10 to $10,000. Made 5 Dec.
    "custom-usd": "https://buy.stripe.com/fZubJ2bjH1Eq9A23RVgEg0x",
    "wa-free": "https://chat.whatsapp.com/G9WLwUiDfK6DKEwlAcjtLo",
    "google": "https://maps.google.com/?cid=10121313852043803730",
    "instagram": "https://www.instagram.com/ashima_empowers/",
    "tiktok": "https://www.tiktok.com/@ashima_empowers",
    "facebook": "https://www.facebook.com/ashima.gautam.16766/",
    "youtube": "https://www.youtube.com/@ashima_empowers"
  },

  // Follower numbers in the "Join me on" strip on the home page. Update once a month. "" = show the name only.
  // Instagram 24.8K checked live 4 Dec 2026. Facebook 7,974 = her personal profile, noted mid-Nov 2026 (check before launch).
  // TikTok 10.3K followers (169.4K likes), checked 5 Dec 2026.
  social: {
    "instagram": "24.8K",
    "tiktok": "10.3K",
    "facebook": "7.9K"
  },

  // Words used in the WhatsApp message when a payment link above is empty.
  labels: {
    "question-10": "the 10-minute One Question call ($39)",
    "consult-30": "the 30-minute call ($99)",
    "consult-60": "the 60-minute call ($149)",
    "emergency-30": "an emergency slot ($149, within 24 to 72 hours, subject to availability)",
    "inner-world": "Empower Your Inner World ($21 a month)",
    "vip-monthly": "the VIP Circle ($199 a month)",
    "coach-reading-45": "the 45-minute coaching reading ($99), after my coaching application",
    "india-30": "the 30-minute call for people living in India (Rs 7,100)",
    "custom-usd": "a session at the price we agreed"
  }
};
