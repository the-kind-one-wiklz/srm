import type { UserFragment } from 'src/shared/api/getUsers/__generated__/getUsers'

export const TEST_USERS: UserFragment[] = [
  {
    id: '97de8877-f8dd-47b4-8a52-fad2391f4797',
    firstName: 'Тизик',
    lastName: 'Полина',
    __typename: 'SrmUser',
  },
  {
    id: '5dc08fd3-52f7-4d4f-a972-e04f09ca9b52',
    firstName: 'Скворцов',
    lastName: 'Вячеслав',
    __typename: 'SrmUser',
  },
  { id: '72d17d3d-8263-40de-8f21-33590aaa65fb', firstName: 'Test', lastName: 'Test', __typename: 'SrmUser' },
  {
    id: '2223a83d-e2e6-404b-b712-4a9be125caa0',
    firstName: 'Алексей',
    lastName: 'Крылов',
    __typename: 'SrmUser',
  },
]
