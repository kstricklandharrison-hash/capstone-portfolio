const msgBtn = document.getElementById("msg-btn");
const msgOutput = document.getElementById("msg-output");

if (msgBtn && msgOutput) {
  msgBtn.addEventListener("click", () => {
    msgOutput.textContent =
      "Thanks for checking out my capstone portfolio draft! More projects coming soon.";
  });
}