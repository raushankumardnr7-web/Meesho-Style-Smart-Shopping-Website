// ================================
// 🛍️ Welcome Message
// ================================

window.onload = function () {

    setTimeout(() => {

        alert(`
🛍️ Welcome to Meesho Smart Store

✨ Discover premium fashion
🔥 Enjoy amazing offers
🤖 AI shopping assistant is ready

Happy Shopping! ❤️
        `);

    }, 1000);

};


// ================================
// 🛒 Add To Cart Function
// ================================

let cartCount = 0;

function addCart(){

    cartCount++;

    alert(
        `🛒 Product Added Successfully!

Total Items in Cart: ${cartCount}`
    );

}


// ================================
// 🔥 Flash Sale Countdown Timer
// ================================

let hours = 1;
let minutes = 0;
let seconds = 0;

const timer = document.getElementById("timer");


let countdown = setInterval(() => {


    if(hours === 0 &&
       minutes === 0 &&
       seconds === 0){

        clearInterval(countdown);

        timer.innerHTML =
        "❌ SALE ENDED";

        return;

    }


    seconds--;


    if(seconds < 0){

        seconds = 59;

        minutes--;

    }


    if(minutes < 0){

        minutes = 59;

        hours--;

    }


    timer.innerHTML =
    `${String(hours).padStart(2,"0")}
    :
    ${String(minutes).padStart(2,"0")}
    :
    ${String(seconds).padStart(2,"0")}`;

},1000);




// ================================
// 🤖 AI Shopping Assistant
// ================================

function talkAI(){

    let ai =
    document.getElementById("aiMessage");


    let replies = [

        "🤖 I found the best fashion deals for you today!",

        "👗 Trending dresses and jackets have huge discounts!",

        "💰 Use coupons to save extra money on your shopping!",

        "⭐ Check top-rated products for the best experience!",

        "🚚 Fast delivery available in your area."

    ];


    let random =
    Math.floor(
        Math.random() * replies.length
    );


    ai.innerHTML =
    replies[random];

}



// ================================
// 💎 Premium Membership
// ================================


let premium =
document.getElementById("premiumBtn");


premium.addEventListener(
"click",

function(){

    this.innerHTML =
    "✅ Premium Activated";


    this.style.background =
    "#00ff99";


    this.style.color =
    "#000";


    alert(
`🎉 Congratulations!

You are now a Premium Member.

Enjoy:
💎 Extra Discounts
🚀 Early Access Deals
🎁 Special Rewards`
    );

});




// ================================
// 🎁 Surprise Discount Generator
// ================================


setTimeout(function(){

    let discount =
    Math.floor(
        Math.random()*40
    ) + 10;


    alert(
`🎁 Surprise Coupon!

Congratulations!

You got ${discount}% OFF.

Use code:
SMART${discount}`
    );


},15000);




// ================================
// ✨ Dynamic Neon Glow Effects
// ================================


setInterval(function(){

let cards =
document.querySelectorAll(
".product, .offer, .coupon, .review"
);


cards.forEach(function(card){

let glow =
Math.random() * 40;


card.style.boxShadow =
`0 0 ${glow}px cyan`;

});


},2000);




// ================================
// 🚀 Smooth Product Entrance Animation
// ================================


let products =
document.querySelectorAll(".product");


products.forEach(function(item, index){

    item.style.opacity = "0";

    item.style.transform =
    "translateY(50px)";


    setTimeout(function(){

        item.style.transition =
        "1s";

        item.style.opacity = "1";

        item.style.transform =
        "translateY(0)";

    }, index * 300);

});
