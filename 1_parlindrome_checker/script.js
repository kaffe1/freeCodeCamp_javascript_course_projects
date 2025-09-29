const checkBtn = document.getElementById("check-btn");
const textInput = document.getElementById("text-input");
const result = document.getElementById("result");

const inputCheck = () => {
  const str = textInput.value;
  if (!str) {
    alert("Please input a value");
  } else {
    if (isPalindrome(str)) {
      displayTrueResult(str);
    } else {
      displayFalseResult(str);
    }
  }
};

const isPalindrome = (str) => {
  const cleanedStr = str.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  for (
    let i = 0, j = cleanedStr.length - 1;
    i < cleanedStr.length / 2;
    i++, j--
  ) {
    if (cleanedStr[i] !== cleanedStr[j]) {
      return false;
    }
  }
  return true;
};
const displayTrueResult = (str) => {
  result.innerText = `${str} is a palindrome`;
};
const displayFalseResult = (str) => {
  result.innerText = `${str} is not a palindrome`;
};

checkBtn.addEventListener("click", inputCheck);
