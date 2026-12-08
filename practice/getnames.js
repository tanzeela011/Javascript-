let para = document.getElementById("h1")


export function getstudent(){
    let array = ["ALi","Ayesha","Rohan","sadaf","Malaika"]

 array.forEach((elem) => {

    para.innerText += elem ;

})

}