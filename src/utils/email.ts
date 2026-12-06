export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isEmail = (value: string) => emailPattern.test(value.trim())
