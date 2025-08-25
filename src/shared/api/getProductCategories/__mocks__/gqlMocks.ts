import type { MockedResponse } from '@apollo/client/testing/core'

import {
  GetProductCategoriesDocument,
  type GetProductCategoriesQuery,
  type GetProductCategoriesQueryVariables,
} from 'src/shared/api/getProductCategories/__generated__/getProductCategories'

export const fetchProductCategoriesMock: MockedResponse<GetProductCategoriesQuery, GetProductCategoriesQueryVariables> =
  {
    delay: 1_000,
    maxUsageCount: Number.POSITIVE_INFINITY,
    request: {
      query: GetProductCategoriesDocument,
    },
    variableMatcher: () => true,
    result: {
      data: {
        srmProductCategories: {
          totalCount: 235,
          pageInfo: {
            hasNextPage: false,
            endCursor: 'MTAw',
            __typename: 'PageInfo',
          },
          edges: [
            {
              node: {
                id: '9039792e-4ef3-11ed-ae72-08c0eb320147',
                name: 'Автокресла',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'b698dd02-4ba1-11ed-b106-08c0eb31fffb',
                name: 'Автомобильные товары и запчасти',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '89cf1e8f-e9f8-11e9-afc7-005056030656',
                name: 'Аксессуары fashion',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '73638bef-4ef2-11ed-b106-08c0eb31fffb',
                name: 'Аксессуары для игрушек',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '90fb34e4-25b4-11eb-8599-1c34dae33151',
                name: 'Аксессуары для праздника',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '5b5674d3-bf0c-11ed-b109-08c0eb31fffb',
                name: 'Алкоголь',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '2f944d46-4e37-11ed-ae72-08c0eb320147',
                name: 'Аптека',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '5c51812f-5efb-11ef-8861-08c0eb32014b',
                name: 'Аптечки для внутренних нужд',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'dc8e7683-36dc-11ea-a07d-0050560306e1',
                name: 'Бады для аптек',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'c75e9dbb-5b54-11ed-b107-08c0eb31fffb',
                name: 'Бады и Витамины',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'd34b8d8b-f701-11e9-9789-005056030656',
                name: 'Бакалея',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'cc5fbccd-4359-11ea-a381-0050560306e1',
                name: 'Бананы',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '0daf141c-4349-11ea-a381-0050560306e1',
                name: 'Барбекю-',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'f8a61112-4eef-11ed-b106-08c0eb31fffb',
                name: 'Бассейны, аксессуары для плавания',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '7a6da13b-e9f2-11e9-afc7-005056030656',
                name: 'Безалкогольные напитки',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '0b181a18-4ef3-11ed-b106-08c0eb31fffb',
                name: 'Блочные контрукторы',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '8b2ebb38-4eee-11ed-b106-08c0eb31fffb',
                name: 'Боди для девочек',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '5cf05c97-4eef-11ed-b106-08c0eb31fffb',
                name: 'Боди для мальчиков',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '0a656add-4ee8-11ed-885a-08c0eb32014b',
                name: 'Бытовая техника и Электроника',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'fcb70dbe-e9f5-11e9-afc7-005056030656',
                name: 'Бытовая химия',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '7d40b0e6-8957-11ee-8861-08c0eb32014b',
                name: 'Велосипеды',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'aa7fa454-1fdb-11ed-885a-08c0eb32014b',
                name: 'Велосипеды 1',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'ba0f798e-1fdb-11ed-885a-08c0eb32014b',
                name: 'Верховая езда',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '9a105cf4-4ef2-11ed-b106-08c0eb31fffb',
                name: 'Водяное оружие',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '67cc17b1-4ef3-11ed-ae72-08c0eb320147',
                name: 'Военная техника',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '807b4054-e9f2-11e9-afc7-005056030656',
                name: 'Газированные напитки российских брендов',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '80e60fa4-2998-11eb-8599-1c34dae33151',
                name: 'Гигиена',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '7bec0688-4fa7-11ed-b96c-08c0eb32008b',
                name: 'Гольфы для женщин-',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '26021f3c-1fdc-11ed-885a-08c0eb32014b',
                name: 'Дайвинг',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'b95c3e59-29a3-11eb-8599-1c34dae33151',
                name: 'Детская гигиена',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '43f18b41-20b1-11ee-ae78-08c0eb320147',
                name: 'Детская гигиена и уход',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '7aeef6ac-4ef2-11ed-b106-08c0eb31fffb',
                name: 'Детские музыкальные инструменты',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '8fcb5417-4eec-11ed-b96c-08c0eb32008b',
                name: 'Детские товары',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'b4f9be8f-7a8a-11eb-85a3-1c34dae33151',
                name: 'Детские товары1',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'f8a61111-4eef-11ed-b106-08c0eb31fffb',
                name: 'Детский спорт',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '7a6da130-e9f2-11e9-afc7-005056030656',
                name: 'Детское питание',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '9f377bd8-4eee-11ed-b106-08c0eb31fffb',
                name: 'Джемперы для девочек',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '04dd540d-ba36-11eb-85ab-1c34dae33151',
                name: 'Диск сцепления',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'bb43e8a2-1aec-11ec-85ad-1c34dae33151',
                name: 'Живые растения',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'a5a70259-4eee-11ed-b106-08c0eb31fffb',
                name: 'Жилеты для девочек',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '1083d1eb-4eef-11ed-b106-08c0eb31fffb',
                name: 'Жилеты для малышей',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '8177de7f-36c2-11ea-a07d-0050560306e1',
                name: 'Замороженные овощи, ягоды, грибы',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '3a40b1b7-e9f8-11e9-afc7-005056030656',
                name: 'Замороженные полуфабрикаты',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'b37460c2-7918-11ec-8856-08c0eb32014b',
                name: 'Запчасти для веломастерских',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '28a28a47-f28d-11ee-8861-08c0eb32014b',
                name: 'Запчасти для холодильного оборудования',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '5b352818-4ef3-11ed-ae72-08c0eb320147',
                name: 'Зимние виды спорта для детей',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '825ffe72-4ef2-11ed-b106-08c0eb31fffb',
                name: 'Игровые наборы',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '916f7832-4ef2-11ed-b106-08c0eb31fffb',
                name: 'Игровые наборы и фигурки',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '9a105cf2-4ef2-11ed-b106-08c0eb31fffb',
                name: 'Игрушечное оружие',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'da9df69d-4ef2-11ed-b106-08c0eb31fffb',
                name: 'Игрушка для купания',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'a07d81f3-4ef2-11ed-b106-08c0eb31fffb',
                name: 'Игрушки для ванной',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '22598d69-a964-11ea-9e08-0050560306e1',
                name: 'Игры и игрушки',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '6ee31122-2e16-11ef-ae7a-08c0eb320147',
                name: 'Измерительные приборы для внутренних нужд',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '86e2a139-c5b2-11e9-bb93-ac1f6b6e023e',
                name: 'Инвентарь и хоз.принадлежности',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '046fb840-f317-11ee-b973-08c0eb32008b',
                name: 'Инструменты',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '229540b1-f317-11ee-b973-08c0eb32008b',
                name: 'Инструменты для внутренних нужд',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '1612bd82-f28c-11ee-b10b-08c0eb31fffb',
                name: 'Источники бесперебойного питания',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '78068e00-7913-11ec-8856-08c0eb32014b',
                name: 'ИТ оборудование',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '7a6da142-e9f2-11e9-afc7-005056030656',
                name: 'Йогурты детские',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '51744e0c-4281-11ea-a381-0050560306e1',
                name: 'Йогурты стерилизованные детские',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '43332546-1fdc-11ed-885a-08c0eb32014b',
                name: 'Кайты',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'fff65ce6-9749-11ed-b970-08c0eb32008b',
                name: 'Канцелярия',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '20646686-4e2d-11ed-ae72-08c0eb320147',
                name: 'Канцелярские товары',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '3ac764ef-12ca-11ef-b10b-08c0eb31fffb',
                name: 'Кассовое оборудование для внутренних нужд',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '26f97239-4efa-11ed-ae72-08c0eb320147',
                name: 'Качалки, каталки',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '3f0e546d-4ef3-11ed-b106-08c0eb31fffb',
                name: 'Квадрокоптеры детские',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '37687d6a-36c2-11ea-a07d-0050560306e1',
                name: 'Кефир детский',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '569360cf-b9c7-11ee-b973-08c0eb32008b',
                name: 'Климатическое оборудование',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'e962b3d4-4e2e-11ed-ae72-08c0eb320147',
                name: 'Книги, хобби, канцелярия',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '889bbee8-4fa7-11ed-b96c-08c0eb32008b',
                name: 'Колготки для женщин-',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '0735ba42-bb60-11ee-b10b-08c0eb31fffb',
                name: 'Комплектующие для оборудования',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '2d2f94dc-fccb-11ee-ae7a-08c0eb320147',
                name: 'Комплектующие для продажи кофе',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '18955b93-4ed6-11ed-ae72-08c0eb320147',
                name: 'Компьютеры и аксессуары',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '3b038fc7-e9f7-11e9-afc7-005056030656',
                name: 'Кондитерские изделия',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '418624fd-e9f8-11e9-afc7-005056030656',
                name: 'Консервированные продукты',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '04c1f424-4ef3-11ed-b106-08c0eb31fffb',
                name: 'Конструкторы',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '79cc83ce-5efd-11ef-8861-08c0eb32014b',
                name: 'Контейнеры для отходов',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '4f002616-1fdc-11ed-885a-08c0eb32014b',
                name: 'Коньки',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '22216c29-4349-11ea-a381-0050560306e1',
                name: 'Коптильня-',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '097d5d0d-1dd3-11ef-ae7a-08c0eb320147',
                name: 'Копчености мякотные из птицы',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'c2633502-4ef3-11ed-ae72-08c0eb320147',
                name: 'Корректор',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '69f2a4dd-e9bc-11ed-b971-08c0eb32008b',
                name: 'Косметическая масса',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '3a40b1b9-e9f8-11e9-afc7-005056030656',
                name: 'Кофе, какао',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '5f2cefaf-1fdc-11ed-885a-08c0eb32014b',
                name: 'Кросс-тренинг',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '1ae06f5f-4ef3-11ed-b106-08c0eb31fffb',
                name: 'Куклы для девочек',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '21b419e1-4ef3-11ed-b106-08c0eb31fffb',
                name: 'Куклы модельные',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '256b5a86-4ef3-11ed-b106-08c0eb31fffb',
                name: 'Кукольные домики и мебель',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '4dce9d65-e9f8-11e9-afc7-005056030656',
                name: 'Кулинария',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '50cd5588-e8b8-11ed-b971-08c0eb32008b',
                name: 'Кухня выпечка1',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '7443a7c6-e8b8-11ed-b971-08c0eb32008b',
                name: 'Кухня выпечка несладкая1',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'f4595ede-4e41-11ed-885a-08c0eb32014b',
                name: 'Леска',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '7199f060-1fdc-11ed-885a-08c0eb32014b',
                name: 'Лыжи и сноуборды',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '120c11d2-4ef3-11ed-b106-08c0eb31fffb',
                name: 'Магнитные конструкторы',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '5b1db301-0b25-11ec-a0ee-ec0d9a21b021',
                name: 'Маркетинг товары промо',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '92e4372e-c5b2-11e9-bb93-ac1f6b6e023e',
                name: 'Материалы',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'a00c46c8-eb62-11e9-ae15-005056030656',
                name: 'Материалы для производства',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: 'e9964710-fc47-11ec-8859-08c0eb32014b',
                name: 'Материалы для текущего ремонта',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '6deabe40-4ef3-11ed-ae72-08c0eb320147',
                name: 'Машинки, наборы машинок',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '28290d36-c038-11ee-b973-08c0eb32008b',
                name: 'Мебель',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
            {
              node: {
                id: '68370791-2486-11ed-885a-08c0eb32014b',
                name: 'Мебель',
                __typename: 'SrmProductCategory',
              },
              __typename: 'SrmProductCategoryEdge',
            },
          ],
          __typename: 'SrmProductCategoryConnection',
        },
      },
    },
  }
