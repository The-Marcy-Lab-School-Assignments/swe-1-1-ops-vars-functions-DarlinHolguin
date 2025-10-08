// Basic Variable & Expression Functions
const calculateArea = (width, height) => {
  // TODO: Calculate and return the area of a rectangle
  return width * height
};
console.log(calculateArea(5, 4));

const isEven = (number) => {
  // TODO: Return true if the number is even, false if odd
  if (number % 2) {
    return false
  } else if (number % 2 === 0) {
    return true
  }
  return isEven
};
console.log(isEven(7))

const convertToFahrenheit = (celsius) => {
  // TODO: Convert celsius to fahrenheit using the formula: (celsius * 9/5) + 32
  let fahrenheit = (celsius * 9 / 5) + 32;
  return fahrenheit
};
console.log(convertToFahrenheit(57))

// String & Variable Functions
const createGreeting = (name) => {
  // TODO: Return a greeting string like "Hello, [name]!"
  return `Hello, ${name}!`
};
console.log(createGreeting("Darlin"));

const getInitials = (firstName, lastName) => {
  // TODO: Return initials by taking first letter of each name
  const firstInitial = firstName[0].toUpperCase()
  const lastInitial = lastName[0].toUpperCase()
  return `${firstInitial}${lastInitial}`
};
console.log(getInitials("Darlin", "Holguin"))

const formatPrice = (price) => {
  // TODO: Return price formatted as "$[price].00" (e.g., "$5.00")
  return `$${price}.00`
};
console.log(formatPrice(5));

// Function Logic Functions
const getLarger = (num1, num2) => {
  // TODO: Return the larger of the two numbers
  if (num1 < num2) {
  } else return num1

  return num2
};
console.log(getLarger(18, 26));

const isValidAge = (age) => {
  // TODO: Return true if age is between 0 and 120, false otherwise
  if (age >= 0 && age <= 120)
    return true
  else return false
};
console.log(isValidAge(-1))

module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};
