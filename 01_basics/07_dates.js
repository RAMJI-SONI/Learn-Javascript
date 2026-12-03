//Dates
let mydate = new Date()

console.log(mydate)
console.log(mydate.toDateString())

let myCreateDate = new Date(23,0,23,5,3)
console.log(myCreateDate.toDateString());

//let Anydate = new Date('2023-01-14')
let Anydate = new Date('01-14-2026') //mm-dd-yyyy
console.log(Anydate.toLocaleString());

//Time stamp useful in making quizess and poles 
let mytimestamp = Date.now()
console.log(mytimestamp);
console.log(myCreateDate.getTime());

console.log(Math.floor(Date.now()/1000));//converting millisec into sec

let myNewDAte  = new Date()
console.log(myNewDAte); 
//We have method by we get month , day , millisec , sec , hour etc
console.log(myNewDAte.getMonth()); //jan = 0 , so dec = 11
console.log(myNewDAte.getMonth()+1); 
console.log(myNewDAte.getDay()); //mon = 1 so thu = 4

myNewDAte.toLocaleString('default',{
    weekday : "long",
    
})
//press ctrl + space for option

