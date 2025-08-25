type GetCurrentDateByTimezoneType = (props: { timeZone: string }) => Date

export const getCurrentDateByTimezone: GetCurrentDateByTimezoneType = ({ timeZone }) =>
  new Date(new Date().toLocaleString([], { timeZone }))
