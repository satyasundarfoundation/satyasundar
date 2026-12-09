export const siteConfig = {
  name: "Satya Sundar Helping Hands Foundation",

  description:
    "Dedicated to uplifting communities through education, healthcare, food support and social initiatives across Hyderabad.",

  url: "https://www.satyasundar.com",

  features: {
    donationEnabled: true,
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/#about" },
    { label: "Initiatives", href: "/initiatives/" },
    { label: "Contact", href: "/contact/" },
  ],

  contact: {
email: "satyasundarhelpinghands@gmail.com",
    phone: "+91 81255 53375",
    address:
      "8-2-700, G-3, Srida Anushka Pride, Banjara Hills Road No. 12, Hyderabad, Telangana",
  },

  socialLinks: {
    whatsapp: "",
    facebook:
      "https://www.facebook.com/people/Satya-Sundar/100091773489047/",
    instagram: "https://www.instagram.com/satyasundar.helpinghands/",
    youtube:
      "https://www.youtube.com/@satyasundar.helpinghands",
  },
} as const;