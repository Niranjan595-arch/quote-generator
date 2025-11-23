const quotes = [
  "Believe you can and you're halfway there.",
  "Success is not final; failure is not fatal.",
  "Dream big. Start small. Act now.",
  "Stay patient and trust your journey.",
  "Every moment is a fresh beginning.",
  "Do something today that your future self will thank you for.",
  "Don't stop until you're proud.",
  "Great things never come from comfort zones.",
  "Push yourself, because no one else will do it for you.",
  "Doubt kills more dreams than failure ever will.",
  "You are stronger than you think.",
  "Everything you can imagine is real.",
  "Little progress each day adds up to big results.",
  "Your only limit is your mind.",
  "Believe in yourself and anything is possible.",
  "Take the risk or lose the chance.",
  "Make today so awesome that yesterday gets jealous.",
  "Act as if what you do makes a difference. It does.",
  "Don't wait for opportunity. Create it.",
  "Start where you are. Use what you have. Do what you can."
];


const  generator=document.getElementById("qg")
const  btn=document.getElementById("clock")


btn.addEventListener("click",()=>{

    const index=Math.floor(Math.random()*quotes.length)
    generator.textContent=quotes[index]
    
})