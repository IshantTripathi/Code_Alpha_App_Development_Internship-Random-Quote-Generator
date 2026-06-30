const quotes = [

{
quote:"The future depends on what you do today.",
author:"Mahatma Gandhi"
},

{
quote:"Success is not final, failure is not fatal.",
author:"Winston Churchill"
},

{
quote:"Dream big and dare to fail.",
author:"Norman Vaughan"
},

{
quote:"Stay hungry, stay foolish.",
author:"Steve Jobs"
},

{
quote:"Believe you can and you're halfway there.",
author:"Theodore Roosevelt"
},

{
quote:"The only limit to our realization of tomorrow is our doubts of today.",
author:"Franklin D. Roosevelt"
},

{
quote:"Do what you can with all you have.",
author:"Theodore Roosevelt"
},

{
quote:"It always seems impossible until it's done.",
author:"Nelson Mandela"
},

{
quote:"Your time is limited, so don't waste it living someone else's life.",
author:"Steve Jobs"
},

{
quote:"Everything you've ever wanted is on the other side of fear.",
author:"George Addair"
},

{
quote:"If you can dream it, you can do it.",
author:"Walt Disney"
},

{
quote:"Don't watch the clock; do what it does. Keep going.",
author:"Sam Levenson"
},

{
quote:"Hard work beats talent when talent doesn't work hard.",
author:"Tim Notke"
},

{
quote:"Great things never come from comfort zones.",
author:"Unknown"
},

{
quote:"Push yourself because no one else is going to do it for you.",
author:"Unknown"
},

{
quote:"Success doesn't just find you. You have to go out and get it.",
author:"Unknown"
},

{
quote:"Don't stop when you're tired. Stop when you're done.",
author:"Unknown"
},

{
quote:"Wake up with determination. Go to bed with satisfaction.",
author:"Unknown"
},

{
quote:"Small steps every day lead to big results.",
author:"Unknown"
},

{
quote:"Discipline is choosing between what you want now and what you want most.",
author:"Abraham Lincoln"
}

];

function newQuote(){

    const random =
        Math.floor(
            Math.random() * quotes.length
        );

    document.getElementById("quote")
    .innerHTML =
        `"${quotes[random].quote}"`;

    document.getElementById("author")
    .innerHTML =
        "- " +
        quotes[random].author;
}

window.onload = newQuote;