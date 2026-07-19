const dictionary = {
  en: {
    appName: "Bele Web App",
    appTagline: "Operational clarity for connected teams.",
  },
};

export function t(key: keyof (typeof dictionary)["en"]) {
  return dictionary.en[key];
}
