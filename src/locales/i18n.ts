import {i18n} from "@lingui/core"
import {detect, fromNavigator, fromStorage, fromUrl} from "@lingui/detect-locale"
import {da, de, en, es, fr, it, ja} from "make-plural/plurals"

/**
 * Add new locale and plurals data here
 */
export const locales = {
  en: "English",
  de: "Deutsch",
  it: "Italiano",
  es: "Español",
  fr: "Français",
  da: "Dansk",
  ja: "日本語",
}
i18n.loadLocaleData({
  en: {plurals: en},
  de: {plurals: de},
  it: {plurals: it},
  es: {plurals: es},
  fr: {plurals: fr},
  da: {plurals: da},
  ja: {plurals: ja},
})

/**
 * Languages in which the family name is written before the given name
 */
export const isFamilyNameFirst = (locale: string): boolean => ["ja"].includes(locale)

export const localeForCountryCodedLanguage = (lang: string): string => {
  if (lang.includes("-")) {
    lang = lang.split("-")[0]
  } else if (lang.includes("_")) {
    lang = lang.split("_")[0]
  }
  return lang
}

export const detectLocale = () => detect(fromUrl("lang"), fromStorage("lang"), fromNavigator())
export const detectedLocale = detectLocale() || "en"

/**
 * We do a dynamic import of just the catalog that we need
 * @param locale any locale string
 */
export async function dynamicActivate(locale: string) {
  // check if we support the (possibly country coded) language
  const localeKeys = Object.keys(locales)
  if (!localeKeys.includes(locale)) {
    const countryCodedLocale = localeForCountryCodedLanguage(locale)
    if (!localeKeys.includes(countryCodedLocale)) {
      locale = "en"
    } else {
      locale = countryCodedLocale
    }
  }
  // const {messages} = await import(`@lingui/loader!./${locale}/messages.po`)
  // i18n.load(locale, messages)
  i18n.activate(locale)
}
