const startButton = document.getElementsByClassName("startButton")[0];
const result = document.getElementById("result");

let startTime;
let timeout;
let waiting = false;
const regex = /^[a-zA-Z0-9_]+$/;

startButton.addEventListener("click", () => {
  if (!waiting) {
   
    result.textContent = "Wait for green...";
    startButton.style.backgroundColor = "red";
    waiting = true;

    const delay = Math.random() * 3000 + 2000; // 2–5 sec

    timeout = setTimeout(() => {
      startButton.style.backgroundColor = "green";
      result.textContent = "CLICK!";
      startTime = Date.now();
    }, delay);

  } else {
  
    if (startButton.style.backgroundColor !== "green") {
 
      clearTimeout(timeout);
      result.textContent = "Too early! Try again.";
      startButton.style.backgroundColor = "lightskyblue";
      waiting = false;
    } else {
    
      const reactionTime = Date.now() - startTime;
      result.textContent = `${reactionTime} ms`;

      const username = prompt("Enter your username");

      startButton.style.backgroundColor = "lightskyblue";
      waiting = false;

      if (!username) {
        result.textContent = "(No username entered, score not saved)";
        
        return;
      }

      if (!regex.test(username)) {
        result.textContent = "Invalid username. Please use only letters, numbers, and underscores. Score not saved.";
        return;
      }

      fetch("/score", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          time: reactionTime
        })
      })
      .then(res => res.json())
      .then(data => {
        if (!data.success) {
          result.textContent = data.message;
        } else {
          result.textContent = `Your time: ${reactionTime} ms`;
        }
      });
    }
  }
});