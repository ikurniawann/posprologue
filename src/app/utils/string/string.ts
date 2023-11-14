const capitalizeFirst = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

const formatRupiah = (num: number): string => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

const removeDots = (text: string | undefined) => {
  return text ? text?.replaceAll('.', '') : ''
}

export {capitalizeFirst, formatRupiah, removeDots}
