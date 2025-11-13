
let str = "accio";

console.log(str.concat("job"));           // Output: acciojob
console.log(str.trim());                  // Trims whitespace (no extra space here though)
console.log(str.startsWith("b"));         // Output: false
console.log(str.endsWith("o"));           // Output: true
console.log(str.includes("acc"));         // Output: true
console.log(str.slice(0, 3));             // Output: acc

let str2 = str.toUpperCase();             // ACCIO
console.log(str);                         // accio (original string not changed)
console.log(str2);                        // ACCIO

console.log(str.indexOf("c"));            // Output: 1
console.log(str.lastIndexOf("c"));        // Output: 2

let str3 = str.replaceAll("c", "k");      // akkio
console.log(str3);                        // Output: akkio

console.log(str[0]);                      // Output: a
console.log(str.charAt(0));               // Output: a
console.log(str.length);                  // Output: 5

// Looping through characters
for (let ch of str) {
    console.log(ch);
}

for (let i = 0; i < str.length; i++) {
    console.log(str[i]);
}

// Your original buggy code:
let str1 = ['a', 'b', 'c', 'd'];
let count = 0;

for (let i = 0; i < str1.length; i++) {
    if (str1.includes(str1[i])) {   // Always true, redundant
        count++;
    }
}
console.log("Count:", count);       // Output: 4 (since all elements exist in the same array)

// Fixed reverse function
function revestr(str3) {
    let reversed = "";
    for (let i = str3.length - 1; i >= 0; i--) {
        reversed += str3[i];        // Use str3[i] instead of str[i]
    }
    return reversed;
}

console.log(revestr("accio"));      // Output: oicca


// console.log(revestr("accio"));

