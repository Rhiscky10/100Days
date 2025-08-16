const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");
const tweetBtn = document.getElementById("tweetBtn");
const quoteBox = document.getElementById("quote-box");

async function getQuote() {
  quoteText.textContent = "Loading...";
  authorText.textContent = "";
  quoteBox.classList.remove("fade");

  try {
    const res = await fetch("https://api.quotable.io/random");
    const data = await res.json();

    const quote = data.content;
    const author = data.author;

    quoteText.textContent = `"${quote}"`;
    authorText.textContent = `— ${author}`;
    quoteBox.classList.add("fade");

    // Set tweet link
    tweetBtn.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(quote + " — " + author)}`;

  } catch (err) {
    quoteText.textContent = "Failed to fetch quote.";
  }
}

copyBtn.addEventListener("click", () => {
  const text = `${quoteText.textContent} ${authorText.textContent}`;
  navigator.clipboard.writeText(text)
    .then(() => {
      copyBtn.textContent = "Copied!";
      setTimeout(() => copyBtn.textContent = "Copy", 1500);
    });
});

newQuoteBtn.addEventListener("click", getQuote);

// Load first quote on start
getQuote();
