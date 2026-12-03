//Arrray

//Array declaration
 const myArray = [0,1,2,3,4,5]
// console.log(myArray[0]);
// //Array indexing start at 0
// //array traverse using index

// //array create shallow copy when we do array-copy-operation

// const myHeros = ['ironman','Spiderman']
// const myarr2 = new Array(1,2,3,4,5)

//Array method

// myArray.push(6)
// myArray.push(7)
// myArray.pop()//Remove last value
// console.log(myArray);

//myArray.unshift(90)
//myArray.shift()//Remove or shift the first value

// console.log(myArray.includes(9));
// console.log(myArray.indexOf(19));
// console.log(myArray.indexOf(3));

// const NewArr = myArray.join()//convert array into string 
// console.log(myArray);
// console.log(NewArr);
// console.log(typeof NewArr);

//Slice or splice

console.log('A',myArray);
const myN1 = myArray.slice(1,3)
console.log(myN1)
console.log('B',myArray);


const myN2 = myArray.splice(1,3) //Remove that portion from original array
console.log('C',myArray);

console.log(myN2);

//interview ques 1 : slice vs splice
