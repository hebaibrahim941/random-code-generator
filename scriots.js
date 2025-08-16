const quotes = [
  {
    text: "Success usually comes to those who are too busy to be looking for it.",
    author: "Henry David Thoreau"
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson"
  },
  {
    text: "The future depends on what you do today.",
    author: "Mahatma Gandhi"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    text: "Hard work beats talent when talent doesn't work hard.",
    author: "Tim Notke"
  }
];
const quoteText = document.querySelector(".quote");
const quoteAuthor = document.querySelector(".sayer");
const button = document.getElementById("newQuoteGen");
button.addEventListener("click",function(){
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selectedQuote = quotes[randomIndex];
  quoteText.textContent = `“${selectedQuote.text}”`;
  quoteAuthor.textContent = `—${selectedQuote.author}`;
});


