const name = "Ramji"
const repoCount = 15

//concatinate
console.log(name + repoCount);

//String interpolation
//backtick
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

//String declartion ways

const gameName = new String('Ramji-hc-com-in')
console.log(gameName[0]);
console.log(gameName.__proto__); //to see the object

console.log(gameName);



console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
 console.log(gameName.indexOf("j"));
// console.log(gameName.includes("Ramji"));

const newString = gameName.substring(0,4)//neagtive values not allowed if yo give negative vaues it start from 0
console.log(newString);


const anotherString = gameName.slice(-7,4)
console.log(anotherString);

const newStringOne = "   hitesh    "
console.log(newStringOne);
console.log(newStringOne.trim()); //Starting and end spaces of trim kardeta


const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20','-'))
console.log(url.includes('hitesh'))
console.log(url.includes('Ramji'))

//String to array based on something

console.log(gameName.split('-'));//based on dash

//today reading insights
// concatinate
// string interpolation
// string declaration
// Methods of string