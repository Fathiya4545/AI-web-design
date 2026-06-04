const display = document.getElementById("display");
const history = document.getElementById("history");
const historyList = document.getElementById("history-list")
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

function updateDisplay() {
  display.value = currentInput;
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      history.textContent = "";
      updateDisplay();
    }

    else if (value === "⌫") {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    }

    else if (value === "=") {
      try {
        const expression = currentInput
          .replace(/×/g, "*")
          .replace(/÷/g, "/");

        if (expression.includes("/0")) {
          display.value = "Cannot divide by 0";
          currentInput = "";
          return;
        }

        const result = eval(expression);

        history.textContent = currentInput + " =";
        historyList.innerHTML += `
        <div>${currentInput} = ${result}</div>
        `;

        currentInput = result.toString();

        updateDisplay();
      }

      catch {
        display.value = "Error";
        currentInput = "";
      }
    }

    else {
      currentInput += value;
      updateDisplay();
    }
  });
});

document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
    currentInput += key;
    updateDisplay();
  }

  if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
  }

  if (key === "Enter") {
    document.querySelector(".equal").click();
  }

  if (key.toLowerCase() === "c") {
    currentInput = "";
    history.textContent = "";
    updateDisplay();
  }
});