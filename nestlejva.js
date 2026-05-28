// HERO BUTTON SCROLL

function scrollProducts() {

    document
    .getElementById("products")
    .scrollIntoView({
        behavior:"smooth"
    });

}


// CONTACT FORM MESSAGE

document
.querySelector("form")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Thank you! Your message has been sent successfully."
    );

});


// NAVBAR SCROLL EFFECT

window.addEventListener("scroll", function(){

    const navbar =
    document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.background =
        "rgba(20,20,20,0.55)";

        navbar.style.backdropFilter =
        "blur(18px)";

    }

    else{

        navbar.style.background =
        "rgba(255,255,255,0.12)";
    }

});


// FADE REVEAL ANIMATION

const sections =
document.querySelectorAll(
".about,.products,.sustainability,.contact"
);

window.addEventListener(
"scroll",
revealSections
);

function revealSections(){

    const trigger =
    window.innerHeight * 0.85;

    sections.forEach(function(section){

        const top =
        section.getBoundingClientRect().top;

        if(top < trigger){

            section.style.opacity="1";

            section.style.transform=
            "translateY(0)";
        }

    });

}


// INITIAL STATE

sections.forEach(function(section){

    section.style.opacity="0";

    section.style.transform=
    "translateY(60px)";

    section.style.transition=
    "all 1s ease";
});


// BACK TO TOP BUTTON

const topBtn =
document.createElement("button");

topBtn.innerHTML="↑";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="30px";
topBtn.style.right="30px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#ffd369";
topBtn.style.color="#222";
topBtn.style.fontSize="24px";
topBtn.style.cursor="pointer";
topBtn.style.boxShadow=
"0 10px 25px rgba(0,0,0,.2)";
topBtn.style.display="none";
topBtn.style.zIndex="999";

window.addEventListener(
"scroll",
function(){

    if(window.scrollY > 500){

        topBtn.style.display=
        "block";
    }

    else{

        topBtn.style.display=
        "none";
    }

});

topBtn.addEventListener(
"click",
function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});