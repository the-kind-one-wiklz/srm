# srm-client-web

- [Confluence](https://space.samokat.ru/pages/viewpage.action?pageId=3943521268)
- [Jira](https://project.samokat.ru/projects/E018/summary)
- [Figma](https://www.figma.com/design/whVPVU79dmfhofvIbghS5I/%D0%9A%D0%B0%D1%80%D1%82%D0%B0-%D0%BF%D1%80%D0%BE%D0%B4%D1%83%D0%BA%D1%82%D0%B0?node-id=1-688&t=nECzyJ1ju8LwByQn-11)
- [Integration stand](https://srm-client-web-integration.samokat.io)

## Настройка

```bash
npm ci
```

## Запуск приложения в режиме разработки

Локальная разработка ведётся на [latest-master](https://srm-client-web-srm-latest-master.samokat.io/) стенде. Для его использования необходимо создать `.env.local` с значениями:

```
WEB_APP_GRAPHQL_SERVER_PROXY_URL=https://srm-graphql-gateway-srm-latest-master.samokat.io
WEB_APP_CONFIG_ENV_PROXY_URL=https://srm-client-web-srm-latest-master.samokat.io/
```

Для запуска локальной версии необходимо выполнить следующую команду:

```bash
npm run start
```

## Запуск тестов

```bash
npm run test
```

## Сборка приложения для production

```bash
npm run build
```

## GQL кодогенерация

```bash
# Скачивает актуальную graphql схему
npm run gql:codegen:download
# Скачивает актуальную graphql схему и генерирует TS типы
npm run gql:codegen
```

## Storybook

```bash
npm run storybook
```

## VSCode setup

- **GraphQL support**. Для поддержки фрагментов, подсветки синтаксиса, навигации по graphql схеме рекомендуется установить [следующее расширение](https://marketplace.visualstudio.com/items?itemName=GraphQL.vscode-graphql)

## Соглашения

Приложение построено согласно [Feature Sliced Design](https://feature-sliced.design/docs/)

## Ролевая модель

В компонентах, которые обернуты провайдером UserInfoProvider, можно использовать следующие хуки:

```javascript
import { usePermission } from 'src/shared/lib/usePermission'
import { useUserInfo } from 'src/shared/ui/UserInfoContext'
import { Permission } from 'src/shared/ui/Permission'
```

Для получения текущего профиля пользователя, проверку на соответствие ролям, операциям, соответственно.

Для показа каких то компонентов, которые удовлетворяют ролям текущего пользователя, можно так же обернуть эти компоненты врапером:

```javascript
import { Permission } from 'src/shared/ui/Permission'

const Component = () => {
  return (
    <Permission operation={SrmOperationCode.CONTRACT_MANAGEMENT}>
      <span>Увидят только пользователи с доступной операцией CONTRACT_MANAGEMENT</span>
    </Permission>
  )
}
```

### Полезные ссылки

- Общие правила оформления кода [тут](https://space.samokat.ru/pages/viewpage.action?pageId=3762376435)
- Общие правила оформления структуры файлов [тут](https://space.samokat.ru/pages/viewpage.action?pageId=3762376635)

### Написание тестов

Утилиты, выполняющие сложные математические вычисления, маппинги данных из одной структуры в другую покрываются unit-тестами
