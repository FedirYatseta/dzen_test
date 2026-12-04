export const formatDate = (date) => {
  const [year, month, day] = date.slice(0, 10).split('-')
  return `${day} / ${month} / ${year}`
}

export const getDefaultPrice = ({ price }) =>
  price.find(({ isDefault }) => isDefault) ?? price[0]

export const getUsdPrice = ({ price }) =>
  price.find(({ symbol }) => symbol === 'USD') ?? price[0]
