type GetUserNameType = (props: { firstName: string; lastName: string }) => string

export const getUserName: GetUserNameType = ({ firstName, lastName }) => `${lastName} ${firstName}`
