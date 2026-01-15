let quote = document.querySelector("#quote");
let author = document.querySelector("#author");
let btngenerate = document.querySelector("#btngenerate");
let api = "https://dummyjson.com/quotes"
let quotes = [];

let toggleThemeBtn = document.querySelector("#toggleTheme");

toggleThemeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.querySelector(".container").classList.toggle("dark");
    btngenerate.classList.toggle("dark");
    btncopyQuote.classList.toggle("dark");

    toggleThemeBtn.innerText =
        document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});

let copyBtn = document.querySelector("#btncopyQuote");

copyBtn.addEventListener("click", () => {
    let textToCopy = `${quote.innerText} — ${author.innerText}`;

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            copyBtn.innerText = "Copied!";
            setTimeout(() => copyBtn.innerText = "Copy Quote", 1200);
        })
        .catch(err => {
            console.log("Copy failed", err);
        });
});

btngenerate.addEventListener("click", setQuote);

function setQuote() {
    let index = Math.floor(Math.random() * quotes.length);

    quote.innerHTML = quotes[index].quote;
    author.innerHTML = quotes[index].author;
}

async function getQuotes() {
    let response = await fetch(api);
    let data = await response.json();
    quotes = data.quotes;
    console.log(quotes);
}

getQuotes();