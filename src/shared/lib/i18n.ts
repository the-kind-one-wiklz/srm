import {
  EN_LOCALE,
  RU_LOCALE,
  initI18n as baseInitI18n,
  pinkyCommonEn,
  pinkyCommonRu,
} from '@ecom-web/react-backoffice-ui'

import en from 'src/shared/config/locales/en.json'
import ru from 'src/shared/config/locales/ru.json'

const { useI18nProvider, I18n, i18nInstance } = baseInitI18n(
  {
    [RU_LOCALE]: { ...ru, ...pinkyCommonRu },
    [EN_LOCALE]: { ...en, ...pinkyCommonEn },
  },
  RU_LOCALE,
)

export { useI18nProvider, I18n, i18nInstance }
