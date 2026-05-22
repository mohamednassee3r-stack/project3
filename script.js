const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;
function slide(to) {
const total = offers.children.length;
index = (index + to + total) % total;
offers.style.transform = `translateX(-${index * 100}%)`;
}
next.onclick = () => slide(1);
prev.onclick = () => slide(-1);
// Auto-slide every 5 seconds
setInterval(() => slide(1), 5000);

var menuItems= [
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food1.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food2.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food3.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food4.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food5.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food6.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food7.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food8.png"
},
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food9.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food10.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image: "food11.png"
}
,
{
name:"LASAL CHEESE",
price:"$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicinelit. At, explicabo.",
image:"food12.png"
}
]
for(i=0; i<6; i++){
    document.getElementById("left").innerHTML+=(`
    <div class="menu-item">
        <img src="${menuItems[i].image}" alt="M">
        <div>
            <h3>${menuItems[i].name} <span> ${menuItems[i].price}</span> </h3>
                <p>${menuItems[i].description}.</p>
                </div>
                </div><!-- menu-item -->
                `)
                }
                for(i=6; i<12; i++){
    document.getElementById("right").innerHTML+=(`
    <div class="menu-item">
        <img src="${menuItems[i].image}" alt="M">
        <div>
            <h3>${menuItems[i].name} <span>${menuItems[i].price}</span> </h3>
                <p>${menuItems[i].description}.</p>
                </div>
                </div>
                `)
                }


var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");


var imagesArr = [];
for (var i = 0; i < images.length; i++) {
imagesArr.push(images[i]);
}

var currentIndex = 0;

// Function to display image in popup
function showImage(index) {
boxItem.style.backgroundImage = "url(" + imagesArr[index].src +
")";
}


for (var j = 0; j < imagesArr.length; j++) {
(function (j) {
imagesArr[j].addEventListener("click", function () {
BoxContainer.style.display = "flex";
currentIndex = j;
showImage(currentIndex);
});
})(j);
}
BtnClose.addEventListener("click", function () {
BoxContainer.style.display = "none";
});



nextBtn.addEventListener("click", function () {
currentIndex++;
if (currentIndex === imagesArr.length) {
currentIndex = 0;
}
showImage(currentIndex);
});

prevBtn.addEventListener("click", function () {
currentIndex--;
if (currentIndex < 0) {
currentIndex = imagesArr.length - 1;
}
showImage(currentIndex);
});



BoxContainer.addEventListener("click", function (event) {
if (event.target === BoxContainer) {
BoxContainer.style.display = "none";
}
});