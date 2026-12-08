
// let add1 = document.getElementById("add")
// let subtract = document.getElementById("sub")
// let divide1 = document.getElementById("divide")
// let multiply1 = document.getElementById("multiply")
// let mod1 = document.getElementById("mod")
// let clear1 = document.getElementById("clear")


// add1.addEventListener("click",function(){
//   let num1 = +document.getElementById("input1").value
// let num2 = +document.getElementById("input2").value
//   let result = num1 + num2
//   console.log(result);
// })
// subtract.addEventListener("click",function(){
//       let num1 = +document.getElementById("input1").value
// let num2 = +document.getElementById("input2").value
//     let result = num1 - num2
//     console.log(result);  
// })
// divide1.addEventListener("click",function(){
//     let num1 = +document.getElementById("input1").value;
//     let num2 = +document.getElementById("input2").value;
//     let result = num1 / num2;
//     console.log(result);    
// })
// multiply1.addEventListener("click",function(){
//     let num1 = +document.getElementById("input1").value;
//     let num2 = +document.getElementById("input2").value;
//     let result = num1 * num2;
//     console.log(result);   
// })
// mod1.addEventListener("click",function(){
//     let num1 = +document.getElementById("input1").value;
//     let num2 = +document.getElementById("input2").value;
//     let result = num1 % num2;
//     console.log(result);   
// })
// clear1.addEventListener("click",function(){
// let num1 = document.getElementById("input1").value= " ";
// let num2 =  document.getElementById("input2").value= "";     
// })





// let mypromise = new Promise(function(resolve , reject) {


//     setTimeout(() => {

//     let order = true
//          if(order){
//         resolve("promise successful!")

//     }else{
//         reject("promise failed!")

//     }

        
//     }, 3000);
   
// })
// console.log(mypromise);

// mypromise
//  .then(function(result) {

//     console.log(result);
    

// });

//   .catch((error)=>{
//     console.log(error);
    

// })

// setTimeout(() => {
//     console.log(mypromise);
    
// }, 5000);


// function redtraffic(){
//     return new Promise(function(resolve){
//         resolve ("stop");
//     })
// }
// function yellowtraffic(){
//     return new Promise(function(resolve){
// resolve("Get Ready");
//     })
// }
// function greentraffic(){
//     return new Promise(function(resolve){
//         resolve ( "Go");  
//     })
// }
// redtraffic()
// .then(function(result){
//     console.log(result);
//     return yellowtraffic()
// })
// .then(function(result){
//     console.log(result);
//     return greentraffic();   
// })
// .then(function(result){
//     console.log(result);  
// })
// .catch(function(error){
//     console.log(error);
// })
// async function completeTasks(){
//     let result1 = await redtraffic();
//     console.log(result1);
//     let result2 = await yellowtraffic();
//     console.log(result2);
//      let result3 = await greentraffic();
//     console.log(result3);   
// }
// completeTasks();