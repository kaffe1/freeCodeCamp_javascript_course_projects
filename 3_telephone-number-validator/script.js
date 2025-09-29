const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const result = document.getElementById("results-div");
const input = document.getElementById("user-input");
const regex1 = /^1 \d\d\d-\d\d\d-\d\d\d\d$/;
const regex2 = /^1 \(\d\d\d\) \d\d\d-\d\d\d\d$/;
const regex3 = /^1\(\d\d\d\)\d\d\d-\d\d\d\d$/;
const regex4 = /^1 \d\d\d \d\d\d \d\d\d\d$/;
const regex5 = /^\d\d\d\d\d\d\d\d\d\d$/;
const regex6 = /^\d\d\d-\d\d\d-\d\d\d\d$/;
const regex7 = /^\(\d\d\d\)\d\d\d-\d\d\d\d$/;
const regexList = [regex1, regex2, regex3, regex4, regex5, regex6, regex7];

const checkNumber = () => {
  const div = document.createElement("div");
  const isMatched = regexList.some((regex) => regex.test(input.value));
  if (!input.value) {
    alert("Please provide a phone number");
  } else if (isMatched) {
    div.textContent = "Valid US number: " + input.value;
  } else {
    div.textContent = "Invalid US number: " + input.value;
  }
  result.appendChild(div);
  input.value = "";
};
const clearContent = () => {
  result.innerHTML = "";
};

checkBtn.onclick = checkNumber;
clearBtn.onclick = clearContent;
