//  Exercise 1
console.log("=== Exercise 1 ===");
const nums = [1, 2, 3, 4, 5];
const double = n => n * 2;

for (const n of nums) {
  console.log(`${n} doubled is ${double(n)}`);
}

//Exercise 2
console.log("\n=== Exercise 2 ===");

const capitalize = (str = "") => {
  const [first = "", ...rest] = [...str];
  return `${first.toUpperCase()}${rest.join("")}`;
};

console.log(capitalize("hello"));
console.log(capitalize("world"));
console.log(capitalize(""));

// Exercise 3
console.log("\n=== Exercise 3 ===");
const colors = ["red", "green", "blue", "magenta", "cyan"];
const capitalizedColors = colors.map(capitalize);
console.log("Original:", colors);
console.log("Capitalized:", capitalizedColors);

// Exercise 4
console.log("\n=== Exercise 4 ===");
const values = [3, 11, 19, 20, 21, 7, 50, 18, 100];
const atLeastTwenty = values.filter(v => v >= 20);
console.log("Original:", values);
console.log("Filtered (>= 20):", atLeastTwenty);

// Exercise 5
console.log("\n=== Exercise 5 ===");
const data = [2, 3, 4, 5];

const sum = data.reduce((acc, n) => acc + n, 0);
const product = data.reduce((acc, n) => acc * n, 1);

console.log("Array:", data);
console.log("Sum:", sum);
console.log("Product:", product);

// Exercise 6
console.log("\n=== Exercise 6 ===");

class Car {
  constructor(model, year) {
    this.model = model;
    this.year = year;
  }

  info() {
    return `${this.model} (${this.year})`;
  }
}

class Sedan extends Car {
  constructor(model, year, balance) {
    super(model, year);
    this.balance = balance;
  }

  details() {
    return `Sedan: ${this.info()} | Balance: $${this.balance}`;
  }


  makePayment(amount) {
    if (amount <= 0) {
      return "Payment must be positive.";
    }
    this.balance = Math.max(0, this.balance - amount);
    return `Paid $${amount}. New balance: $${this.balance}`;
  }
}

const civic = new Car("Honda Civic", 2020);
console.log("Car info:", civic.info());

const camrySedan = new Sedan("Toyota Camry", 2022, 12500);
console.log(camrySedan.details());
console.log(camrySedan.makePayment(1500));
console.log(camrySedan.details());
