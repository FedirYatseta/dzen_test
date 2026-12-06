export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isEmail = (value) => emailPattern.test(value.trim())
