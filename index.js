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