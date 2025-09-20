//
//
//

// function contact(event) {
//     event.preventDefault();
//     const loading = document.querySelector('.modal__overlay--loading');
//     const success = document.querySelector('.moadl__overlay--success');
//     loading.classList += " modal__overlay--visible";
//     emailjs.sendForm(
        
//     )
// }

let isModalOpen = false;
let contrastToggle = false;
const scaleFactor = 1 / 20;


function moveBackground(event){
   const shapes = document.querySelectorAll(".shape"); //returns array
   const x = event.clientX * scaleFactor;
   const y = event.clientY * scaleFactor;
   console.log(x, y);

   for(let i = 0; i < shapes.length; i++){
    const isOdd = i % 2 !== 0;
    const boolInt = isOdd ? -1 : 1; // shorthand if conditional
    shapes[i].style.transform = `translate(${boolInt*x}px, ${y*boolInt}px)`;
   }
}

function toggleContrast(){
    contrastToggle = !contrastToggle;

    if(contrastToggle){
    document.body.classList.add("dark-theme")}
    else {
        document.body.classList.remove("dark-theme")
    }
}

function toggleModal(){

    console.log('toggleModal');
        console.log(isModalOpen);

    if (isModalOpen === true){
        isModalOpen = false;
        return document.body.classList.remove("modal--open");
    }
    isModalOpen = true;
    //toggleModal
    document.body.classList.add('modal--open');
        console.log(isModalOpen);
}


document.querySelector(".toggle").addEventListener("click", toggleModal);