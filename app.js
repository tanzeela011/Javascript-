// console.log("Hello");

// const
// reassign
// const year = 2022
// year = 2021
// console.log(year);


// declare without value not allowed
// const age;
// console.log(age);


// /   string 

// let name = "ayesha";
// console.log(name);
//  console.log(typeof(name));

// // number  

//  let year = 2022;
//  console.log(year);
//  console.log(typeof(year));

// //  boolean   

// let isfemale = true;
// console.log(isfemale);
// console.log(typeof(isfemale));

// let ismale = false;
// console.log(ismale);
// console.log(typeof(ismale));

// // addition   

// let add1 = true;
// let add2 = false;
// console.log(add1 - add2);
// console.log(typeof(add1 - add2));


// // undefined   

// let code;
// console.log(code);
// console.log(typeof(code));

// // null 
// let car = null;
// console.log(null);
// console.log(typeof(car));

// let greet = "Hello My Website";
// alert(greet);


// let message = "Error! Please enter a valid password";
// alert(message);

// let newmsg = " Welcome to JS Land...\n Happy coding! ";
// alert(newmsg);









// let username;
// console.log(username);

// let myName = "Tanzeela Mukhtar";
// console.log(myName);


// let message = "Hello world";
// alert(message);

// // Concatenation
// let email = " Tanzeela@gmail.com";

// alert("My Email address is"+ email);

// // template literals
// let email2 = " Tanzeela@gmail.com";

// alert(`My Email address is ${email2}`);



// document.write ("<p>Yah! I can write HTML content through Javascript</p>");


// 5 legal and illegal varaiables

// legal

// let Name;
// let my_name;
// let _age;
// let price;
// let $price;


// illegal

// let 2age;
// let my name;
// let @price;
// let full.name;
// let my-name;


// Displaying

// document.write("<h2>A heading stating “Rules for naming JS variables” <h2>");

// document.write("<h4>Variable names can only contain , numbers , $ and _ . For example $my_1stVariable. <h4>");

// document.write("<h4> Variables must begin with a letter, $ or _ . For example $name, _name or name. </h4>");

// document.write("<h4> Variable names are case sensitive.</h4>");

// document.write("<h4> Variable names should not be JS Keywords .</h4>");

// let name ="Tanzeela";
// // 

// console.log(name[name.length - 1]);
// console.log(name.length);

// let name = "tanzeela";
// let uppercase = name.toUpperCase();

// console.log(name.toUpperCase());
// console.log(uppercase);

// let name = "tanzeela";
//  let uppercase = name.toLowerCase();
//  console.log(name.toLowerCase());
//   console.log(uppercase);


//   let message = "My favourite language is javascript"
//   console.log(message.includes("javascript"));
//    console.log(message.includes("is"));
//     console.log(message.includes("my"));
//     console.log(message.includes("favourite"));



//     let msg = "hello world"
//     console.log(msg.indexOf("e"));

//     let slice = "Iam practiced JavaScript"
//     console.log(slice.slice(0,3));

//     let text1 = "I like puppies"
//     let text2 = text1.replace("like","love");
//     console.log(text2.replace("puppies","cats"));





// assignment



// question=1

// let institute = "Taabir Technical Center";

// // includes 

// console.log(institute.includes("Technical"));

//     //  indexof 
// console.log(institute.indexOf("Technical"));





// question=2

// let student = "MUHAMMAD HASSAN";

//     // lowercase 
// console.log(student.toLowerCase());

// //   new varaible

// let lowercase = student.toLowerCase();
// console.log(lowercase.slice(0,8));





// question=3 

// let email = "student@gmail.com";

//     //   includes 
// console.log(email.includes("@"));

//    //   indexof 

//  console.log(email.indexOf("@"));




// let name = "  hi ";
// console.log(name.trim());

// let text1 = "hello";
// console.log(text1.charAt(3));

// let text2 = "python is difficult";
// console.log(text2.startsWith("python"));
// console.log(text2.endsWith("difficult"));

// let text3 = "Iam learning javascript";
// console.log(text3.split(" "));



// let greets = "hi"
// console.log(greets.repeat(20));



// Arithmetic operator

// addition +

// let num1 = 3;
// let num2 = 4;
// let result = num1 + num2 ;
// console.log(result);

// // subtraction

// let num3 = 10;
// let num4 = 5;
// let result1 = num3 - num4 ;
// console.log(result1);


// // multiplication

// let num5 = 8;
// let num6 = 5;
// let result2 = num5 * num6 ;
// console.log(result2);


// Division

// let num7 = 50;
// let num8 = 25;
// let result3 = num7 / num8 ;
// console.log(result3);


// // Modulus %

// let num9 = 25;
// let num10 = 4;
// let result4 = num9 % num10 ;
// console.log(result4);


// // exponent
// let num11 = 5
// let num12  = 2
// console.log();




// Assignment 

// question1 
// let age = 21
// let msg = "Iam ${age} years old"
// alert(`I am ${age} years old`);

// // question 2

// let visit = 10;
// alert(`You have visited this site ${visit} times`);


// // question3

// let birthyear = 2005;

// document.write(`My Birth year is ${birthyear} <br>`);

// typeof(birthyear);

// let type = typeof(birthyear);

// document.write(`Datatype of My declared varaiable is ${type} <br>`);


// // question 4 
//  let visitorname = "John Doe";
//  let title = "T-shirts"; 
//  let quantity = 5;
//   document.write(`${visitorname} ordered ${quantity} ${title} on XYZ Clothing store`);


// question 1 
//    Traffic signal 

// let signal = prompt("Enter a color")

// if ( signal === "red"){
//     alert("stop")
// }
// else if ( signal === "yellow"){
//     alert("Get ready!")
// }
// else if ( signal === "green"){
//     alert("Go!")

// }
// else{
//     alert("Invalid signal !")
// }



// question 2 

// student grade calculator 
//  let marks = +prompt("Enter your marks")


//  if (marks > 100 ){
//     alert("Invalid Marks")
//  }
//  else if (marks == false){
//     alert("Please enter a number!")

//  }
//  else if (marks >= 90 ){
//     alert("A+")
//  }

//  else if (marks >= 80 ){
//     alert("A")

//  }
//  else if (marks >= 70){
//     alert("B")

//  }
//  else if (marks >= 60){
//     alert("C")

//  }
//  else if (marks >= 50){
//     alert("D")

//  }
//  else if (marks < 50 ){
//     alert("Fail")

//  }


// question 3
// let username = "admin";
// let password = 1234;

// if(username === "admin"){
// if(password === 1234)
//    {
//      alert("login successful !")

// }else{
//    alert("Incorrect password")
// }
// }else{
//    alert("Invalid Username")
// }


// question 3
// let username = prompt("Enter your username");
// let password = +prompt("Enter your Password");

// if(username === "admin"){
// if(password === 1234)
//    {
//      alert("login successful !")

// }else{
//    alert("Incorrect password")
// }
// }else{
//    alert("Invalid Username")
// }

// extra practice 


// let withdraw = +prompt("Enter your withdraw amount");
// let pin = 1234;
// let balance = 500000;


// if(pin == 1234){
// if(withdraw > balance){
//    alert("Insufficient balance!")

// }else{

//    alert("Transaction successful .....!")
// }


// }else{
//    alert("Invalid pin")

// }
//  let remaining = balance - withdraw
// alert(`Your remaining amount = ${remaining}`)



// assignment 
// console.log(true && true);
// //   true and true = true 

// console.log(true && false);
// // true and false = false 
// console.log(false && true);
// // false and true = false 
// console.log(false && false);
// //   false and false = false 
// console.log(true || true);
// //  true or true = true 
// console.log(true || false);
// //   true or false = true 
// console.log(false || true);
// // false or true = true 
// console.log(false || false);
// //  false or false = false 
// console.log(!true);
// // false         
// console.log(!false);
// //   true 
// console.log(true && !false);
// // true and true = true 
// console.log(false || !false);
// //  fasle or true = true 
// console.log(!true && false);
// //  false and false = false 
// console.log((true && false) || (true && true));
// //  false      or     true =  true 
// console.log((!false && true) || !true);
// //   true         or false = true 
// console.log((true || false) && !(false && true));
// //  true      and   true  = true 
// console.log(false || true && false);
// // true    and false = false 
// console.log(!false || false && true);
// //   true    and true = true 
// console.log(true && !true || false);
// //   false      or false = false 
// console.log(!false && true || !true);
// //   true     or false = true 

// 10 elements array, indexing of 2 elements ,undefined elements ,elements on 7 replace it ,lenght of full array, get last element 

// let students = [ "Ali" , "ayesha" , "mango" , "tom" , "hamza" , "hina" ,"sara ", "hira " , "iqra" ,"ahmed"]

// console.log(students);
// console.log(students[4]);
// console.log(students[7]);
// console.log(students[12]);
//   students[7] = "mango"

// console.log(students); 

// console.log(students.length);

// console.log(students[students.length - 1]);
// students.length = 0
// console.log(students);


// 5 elements main array ,nested on 2 and 4 


// let array = ["Ali ", "sania" , ["tom", 1 , "Ayesha " ,["Mango","banana" ] ], "Hamza" , "Sadaf", 567, 100 ]
// console.log(array);
// console.log(array[2]);
// console.log(array[2][3][array[2][3].length - 1]);

// let array2 = array[2][3];
// console.log(array2[array2.length - 1]);


// push 

// let fruite1 = [ "Apple" , "Mango" , "banana"]
// fruite1.push("kiwi")
// console.log(fruite1); // "Apple" , "Mango" , "banana" , "kiwi"
// console.log(fruite1.push("kiwi")); //  5

// // pop 

// fruite1.pop()
// console.log(fruite1);
// console.log(fruite1.pop()); // kiwi

// // unshift 

// let counting = [ "one" , "two" , "three" , "four"]
// counting.unshift("negative","zero") 
// console.log(counting); //"negative","zero"  "one" , "two" , "three" , "four" 
// console.log(counting.unshift("negative","zero")); // 8

// // shift 

// let removed = counting.shift() ;
// console.log(removed); //negative

// console.log(counting.shift()); //zero





// let menu = [  ["burger", "pizza"] , ["Tea" , "coffee"] , ["cake", "icecream"] ]
   


// menu[0].push("sandwich")
// console.log( menu );


// let remove = menu[1].pop()
// console.log( remove );

// menu[2].unshift("brownie")
// console.log(menu);

// menu.unshift(["fries","nuggets"])
// menu.pop(["fries","nuggets"])

// console.log(menu);


// let fruit1 = ["mango", "banana","kiwi"]
// console.log(fruit1.includes("kiwi"));
// console.log(fruit1.includes("orange"));



// let num2 = ["one", "two", "three", "four"]
// console.log(num2.indexOf("two"));
// console.log(num2.indexOf("five"));
// let result = num2.slice(1,3)
// console.log(result);
// console.log(num2);

// let num1 = ["one" , "two" , "three" , "four" , "five" , "six" ,"seven"]

// let result = num1.splice(1,4,"numbers") //replacement
// console.log(num1);

// num1.splice(3,3,"mango")
// console.log(num1);


// num1.splice(4)         //deletion 
// console.log(num1);

// num1.splice(3,1,"fruits")  
// console.log(num1);


// num1.splice(4,0,"vegetables")        //addition
// console.log(num1);

// num1.splice(1,1)
// console.log(num1);


// let num1 = [1 , 2 , 3 , 4 , 5]
// let num2 = [6 , 7 , 8 , 9 , 10]
// let new1 = [11 , 12 , 13]
// let result1 = num1.concat(num2 , new1 )
// console.log(result1);


// Counting (descending order) 

// for (let i=100 ; i>=1 ; i--){
//     console.log(i);

// }

// console.log("Hello ");
// for(let i = 1; i<=100 ; i++){
//  console.log(`2 x ${i} = ${2*i}`);
 
// }


// // for(let i = 100; i<=0 ; i--){
// //  console.log(`2 x ${i} = ${2*i}`);
 
// // }
// let fruits = ["Apple","Mango","Banana","Kiwi"]
// for(i=fruits.length - 1 ; i>=0 ; i--){
// console.log(fruits[i]);

// }



// dot notation name,bracket brand , add property , year update , delete , array inside object users[] add through syntax, delete third one user ,



// let car = {                                    //object creation
//     brand:"Toyota",
//     year : 2022 ,
//     color : "Red",
//     Registration: 1234,
//     dimensions:{
//         length:"10cm",
//         width: "100cm",
//         height:"200cm"
//     }

// }

// console.log(car.dimensions);
// console.log(car.dimensions.height);
// car.dimensions.fuel = ["petrol", "diesel","CNG"]
// console.log(car);
// console.log(car.dimensions.fuel[1]);


// console.log("brand" in car);
// console.log(Object.keys (car));
// console.log(Object.values (car));
// console.log(Object.entries (car));

// console.log(car.year);                 //dot notation       to access
// console.log(car["brand"]);          // bracket notation      to access

// car.condition = "used"          //add property            adding new property
// console.log(car);

// car.year = 2023                //year update                   updating exsisting property 

// console.log(car);
//  delete car.brand                 // deletion                  deleting property

// console.log(car);

// car.users = ["Ali" , "Ayesha" , "sara" , "Tom"]       //adding array     array inside an array 

// console.log(car);

// delete car.users[2]

// console.log(car);                      //deleting third one 


// array of object of 5 element ,each object has 3 keys,object all keys,2nd last object print keys values both use method, 3rd array updation (any key) ,add elememt at start and at end ,   



// Assignment

// let classX = [

//     {
//         name: "Ayesha" ,
//         city: "karachi",
//         email:"ayesha@gmail",
//     },
//     {
//           name: "Ali" ,
//         city: "Multan",
//         email:"Ali@gmail",
//     },
//     {
//           name: "Hina" ,
//         city: "karachi",
//         email:"Hina@gmail",
//     },
//     {
//           name: "hamza" ,
//         city: "lahore",
//         email:"hamza@gmail",
//     },
//     {
//           name: "sadaf" ,
//         city: "KPK",
//         email:"sadaf@gmail",
//     },
// ]
// console.log(Object.keys(classX[0]));     // printing keys
// console.log(Object.entries(classX[3]));  //printing both keys values
// classX[2].name= "Hania"            //3rd array updation
// console.log(classX[2]);
// classX.push({                          //Adding element at start
//     name:"Fasi",
//     city:"Karachi"
// })
// classX.unshift({                     //Adding element at start
//     name:"faria",
//     city:"Islamabad"
// })
// console.log(classX);



// let students = [
//     { name: "Ali", marks: 85 },                                            
//     { name: "Ahmed", marks: 45 },
//     { name: "Sara", marks: 72 },
//     { name: "Ayesha", marks: 30 },
//     { name: "Usman", marks: 90 }
// ];

// for(i=0 ; i<=students.length ; i++){

// console.log();





// }





//for in loop on object

// let student1 = {
//     name : "Ayesha",
//     class : 10,
//     city : "Karachi"
// }

// for(let key in student1){
//     console.log(student1[key]);
    

// }
// for(let key in student1){
//     console.log(`${key} : ${student1[key]}`);
    
// }

// //for in loop on array

// let colors1 = [
//     "color1",
//     "color2",
//     "color3",
// ]

// for(let index in colors1){
//     console.log(colors1[index]);
    

// }

//for in loop on arrray of object


// let array = [
 
//     {
//         name : "Asif",
//         class : 10
//     },
//     {
//           name : "Yumna",
//         class : 8
//     },
//     {
//           name : "yalina",
//         class : 3
//     },
//     {
//           name : "hina",
//         class : 8
//     }
// ]

// for(let index in array){

//     console.log(array[index].class);
    
// }



// function division(){
//     let num1 = 50;
//     let num2 = 25;
//     division = num1 / num2;
//     console.log(division);
    

// }
// division()


// function greet(name){
//     console.log(`Hello  ${name}!`);
    
// }

// greet("Ali");
// greet("Hamza");


                                      
// use of return 
// function add(a,b){
//     return   a + b ;
    
// }
// let result = add(10,60)
// console.log(result);

// let patients = [
//     {
//         name: "Ali",
//         age: 25,
//         disease: "Fever",
//         fee: 1000,
//         paid: true
//     },
//     {
//         name: "Sara",
//         age: 30,
//         disease: "Flu",
//         fee: 1500,
//         paid: false
//     },
//     {
//         name: "Ahmed",
//         age: 45,
//         disease: "Cough",
//         fee: 800,
//         paid: true
//     },
//     {
//         name: "Zain",
//         age: 55,
//         disease: "Headache",
//         fee: 1200,
//         paid: false
//     }
// ];






// // Task 1: Display All Patients 

// function displaypatient(){

//     for(i=0; i<=patients.length - 1; i++ ){
//         console.log(`${patients[i].name}-${patients[i].age}-${patients[i].disease}-${patients[i].fee}`);
        
//        if (patients[i].paid == true){
//         console.log("Payment completed");
        
//     }else{
//         console.log("Payment pending");
      
//     }
//     }      
// }
// displaypatient();


// // Task 2: Search Patient

// function findPatient(name) {
//  for(i=0 ; i<= patients.length-1 ; i++){

//  if ( patients[i].name == name  )
//     {

//     console.log(`${patients[i].name} ${patients[i].disease}`);
    

//  }else{
//     console.log("Patient Not Found");
    
//  }
   
//  }
// }
// findPatient(  "zain");







// Task 3: Identify Senior Patients

// function checkSeniorPatients(){
//     for(i=0 ; i<= patients.length-1 ; i++){
// if ( patients[i].age >= 40  ){
//     console.log(`${patients[i].name} : Senior Patient`);
    

// }else{
//  console.log(`${patients[i].name} : regular Patient`);
// }

//     }

// }
// checkSeniorPatients();


// //Task 4: Count Total Patients


// function countPatients(){
//     return patients.length;

// }

// console.log(`Total patients  : ${countPatients()}`);
// ;





// let btn = document.getElementById("btn")
//  btn.addEventListener("click", function(){
//     Swal.fire({
//   title: "🚨 Breaking News: It's Me!",
//   width: 800,
//   padding: "8em",
//   color: "#000000",
  
//   background: "#642c60 url(https://i.pinimg.com/originals/fd/e4/98/fde4984633f7a0e8acb0b6f0163c50f5.gif)",
//   backdrop: `
//     rgba(123, 0, 41, 0.4)
//     url(https://i.gifer.com/XOsX.gif)
    
//     left top
//     no-repeat
//   `
// });
//  })
// let counter = 0;
// let counterdisplay =  document.getElementById("counter")
// let increase1 =  document.getElementById("increase")
// let decrease1 =  document.getElementById("decrease")
// let reset1 = document.getElementById("reset")


// increase1.addEventListener("click" , function(){
//   counter++;
//   counterdisplay.innerText = counter;
// }
// )

// decrease.addEventListener("click",function(){
//   counter--;
//   counterdisplay.innerText = counter;

// }
// )
// reset.addEventListener("click",function(){
//   counter = 0;
//   counterdisplay.innerHTML = counter;

// }
// )


                                                    // forEach 

//  let fruits = [ "Apple ","Mango", "Kiwi","grapes","orange"]

//  fruits.forEach((elem,index) => {
//   console.log(`${index} : ${elem}`);
  
//  });

//  

//  num.forEach((elem) => {
 
// // console.log(elem*2);

//  });

//  console.log();
 


// let num = [10, 20 ,30 ,40 ,50]

//    let result = num.map((elem) => {

//   return  elem*2 ;
  
//  });
// console.log(result);


// let num = [10, 20 ,30 ,40 ,50]
// lrt number = num.map((elem)=>{


// })


// console.log("Start");


// setTimeout(()=>{
// console.log("data fetching");
// },2000)



// let button = document.getElementById("btn")

// button.addEventListener("click",function(){
// setTimeout(()=>{
// let num = +prompt("Enter Last number")

// for (let i = 1; i <=num; i++) {
//    console.log(i);
   
    
// }

// },2000)


// })



// let button = document.getElementById("btn")

// button.addEventListener("click",function(){
// setInterval(()=>{
// // let num = +prompt("Enter Last number")

// for (let i = 1; i <=10; i++) {
//    console.log(i);
   
    
// }

// },1000)


// })
// let count=0;

// let myinterval = setInterval(() => {
//    count++;
//    if(count<=5){
//       console.log("hello");
      

//    }else{
//           clearInterval(myinterval)
//    }
   
// }, 2000);


// let count=0;

// let myinterval = setInterval(() => {

//    count++;
//    if(count<=5){
//       console.log("Hi! Its me!");
      

//    }else{
//       clearInterval(myinterval)
//    }
   
// }, 1000);







   

   





















































