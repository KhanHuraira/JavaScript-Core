let a = 6;
let b = 2;

// Arithmetic operator

console.log("Addition" , a + b);
console.log("Substraction" , a - b);
console.log("Product" , a * b);
console.log("Division" , a / b);
console.log("Modulus" , a % b);
console.log("Exponent" , a ** b);

// Unary Operator

let c = 10;
console.log("Pre increment" , ++c);

let d = 10;
console.log("Post increment" , d++);

let e = 10;
console.log("Pre decrement" , --a);

let f = 10;
console.log("Post decrement" , a--);

// Assignment Operator

let g = a;
console.log("a =" , a , "& g =" , g);

g += 5;
console.log("g += 5" , g);

g -= 5;
console.log("g -= 5" , g);

g *= 5;
console.log("g *= 5" , g);

g /= 5;
console.log("g /= 5" , g);

g %= 5;
console.log("g %= 5" , g);

g **= 5;
console.log("g **= 5" , g);

// Comparision Operartor

let h = 20;
let i = 20;
let j = "20";
let k = 30;

console.log(h == i);
console.log(h != i);
console.log(h > k);
console.log(h < k);
console.log(h >= k);
console.log(h <= k);
console.log(h === j);   // checks type also
console.log(h !== j);

// Logical Operator

console.log(true && false);
console.log(true && true);

console.log(true || false);
console.log(true || true);

console.log(!true);
console.log(!false);