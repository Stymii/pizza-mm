// ===================================
// MM Pizzerie - Script complet
// ===================================


document.addEventListener("DOMContentLoaded",()=>{


// Anul automat în footer

const year = document.getElementById("year");

if(year){

    year.textContent = new Date().getFullYear();

}




// ================================
// Meniu mobil
// ================================


const menuButton =
document.querySelector(".menu-toggle");


const nav =
document.querySelector("nav");



if(menuButton && nav){


    menuButton.addEventListener("click",()=>{


        nav.classList.toggle("active");


        menuButton.textContent =
        nav.classList.contains("active")
        ? "✖"
        : "☰";


    });


}




// ================================
// Închidere meniu după click
// ================================


document.querySelectorAll("nav a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        if(nav){

            nav.classList.remove("active");

        }


    });


});






// ================================
// Scroll lin
// ================================


document.querySelectorAll('a[href^="#"]')
.forEach(link=>{


link.addEventListener("click",(e)=>{


const target =
document.querySelector(
link.getAttribute("href")
);



if(target){


e.preventDefault();


target.scrollIntoView({

behavior:"smooth"

});


}



});


});






// ================================
// Animatii la scroll
// ================================


const animated =
document.querySelectorAll(
"section, .card, .review"
);



animated.forEach(item=>{

    item.classList.add("hidden");

});



const observer =
new IntersectionObserver(entries=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},{

threshold:0.15

});




animated.forEach(item=>{


observer.observe(item);


});







// ================================
// Buton comanda
// ================================


const order =
document.querySelector(".order-btn");



if(order){


order.addEventListener("click",()=>{


window.location.href =
"tel:0721877262";


});


}






// ================================
// Efect carduri meniu
// ================================


const cards =
document.querySelectorAll(".card");



cards.forEach(card=>{


card.addEventListener("mouseenter",()=>{


card.style.transform =
"translateY(-12px) scale(1.03)";


});



card.addEventListener("mouseleave",()=>{


card.style.transform =
"translateY(0) scale(1)";


});


});







// ================================
// Buton inapoi sus
// ================================


const topButton =
document.createElement("button");


topButton.innerHTML="⬆";


topButton.className="top-button";


document.body.appendChild(topButton);




window.addEventListener("scroll",()=>{


if(window.scrollY > 500){


topButton.style.display="block";


}else{


topButton.style.display="none";


}


});



topButton.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});



});