const input = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const output = document.getElementById("output");

const checkInput = () => {
  output.classList.add("invalid");
  output.classList.remove("inactive");

  if (!input.value) {
    output.textContent = "Please enter a valid number";
  } else if (input.value.match(/[.e]/g)) {
    output.textContent = "Please enter a natural number, don't use 'e' or '.'";
  } else if (Number(input.value) < 1) {
    output.textContent = "Please enter a number greater than or equal to 1";
  } else if (Number(input.value) > 3999) {
    output.textContent = "Please enter a number less than or equal to 3999";
  } else {
    output.classList.remove("invalid");
    output.textContent = convertNumber(Number(input.value));
  }
};

const convertNumber = (number) => {
  const fArr = [onesToR, tensToR, hundredsToR, thousandsToR];
  const nArr = [];
  let result = "";
  while (number > 0) {
    nArr.push(number % 10);
    number = Math.floor(number / 10);
  }

  nArr.forEach((n, index) => {
    result = fArr[index](n) + result;
  });

  return result;
};

const onesToR = (n) => {
  switch (n) {
    case 0:
      return "";
    case 1:
      return "I";
    case 2:
      return "II";
    case 3:
      return "III";
    case 4:
      return "IV";
    case 5:
      return "V";
    case 6:
      return "VI";
    case 7:
      return "VII";
    case 8:
      return "VIII";
    case 9:
      return "IX";
    default:
  }
};
const tensToR = (n) => {
  const map = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"];
  if (n < 0 || n > 9 || !Number.isInteger(n)) {
    throw new Error("tensToR 只接受 0–9 的整数");
  }
  return map[n];
};
const hundredsToR = (n) => {
  const map = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"];
  if (n < 0 || n > 9 || !Number.isInteger(n)) {
    throw new Error("hundredsToR 只接受 0–9 的整数");
  }
  return map[n];
};
const thousandsToR = (n) => {
  switch (n) {
    case 1:
      return "M";
    case 2:
      return "MM";
    case 3:
      return "MMM";
  }
};

convertBtn.addEventListener("click", () => {
  checkInput();
});
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkInput();
});
