// Typewriter Effect

const text = "CS Student | Web Developer | Aspiring Zoho Engineer 💻✨";

let i = 0;

function typeWriter() {

  if (i < text.length) {

    document.getElementById("tagline").innerHTML += text.charAt(i);

    i++;

    setTimeout(typeWriter, 80);

  }

}

typeWriter();

// Greeting Button

function sayHello() {

  alert("Hey there! 👋 Thanks for visiting my portfolio 💜");

}

// Dark Mode Toggle

const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  toggleBtn.textContent = 

    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";

});