let price = 19.5;
let cash = 10;
let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100],
];

function getChanges(cash) {
  const changeInfo = [];
  const changeInfoFinal = [];
  let changeXX = cash * 100 - price * 100;

  if (changeXX < 0) {
    alert("your cash should not be lower than the price");
    return;
  } else if (changeXX == 0) {
    return "No change due - customer paid with exact cash";
  } else;

  //----------get changeXX----------
  for (let i = cid.length - 1; i >= 0; i--) {
    const curDrawer = cid[i];
    const curCoinValueXX = getCoinValue(curDrawer[0]) * 100;
    let curCoinN = 0;
    while (curCoinValueXX <= changeXX && curDrawer[1] * 100 > 0) {
      curCoinN++;
      curDrawer[1] = (Math.round(curDrawer[1] * 100) - curCoinValueXX) / 100;
      changeXX -= curCoinValueXX;
      console.log(changeXX, curCoinValueXX, curCoinN);
    }
    const changeItem = [curDrawer[0], curCoinN];
    changeInfo.push(changeItem);
  }
  //----------filter changeInfo----------
  for (let i = 0; i < changeInfo.length; i++) {
    if (changeInfo[i][1] > 0) {
      changeInfo[i][1] =
        "$" +
        Math.round(changeInfo[i][1] * getCoinValue(changeInfo[i][0]) * 100) /
          100;
      changeInfoFinal.push(changeInfo[i]);
    }
  }

  //----------present status----------
  let status = "";
  const sumOfDrawerXX = cid.reduce((sum, item) => {
    return (sum += Math.round(item[1] * 100));
  }, 0);

  if (changeXX == 0 && sumOfDrawerXX > 0) {
    status = "OPEN";
  } else if (changeXX == 0 && sumOfDrawerXX == 0) {
    status = "CLOSED";
  } else if (changeXX > 0) {
    status = "INSUFFICIENT_FUNDS";
    return [["Status", status]];
  } else;

  return [["Status", status], ...changeInfoFinal];
}
const getCoinValue = (coin) => {
  switch (coin) {
    case "PENNY":
      return 0.01;
    case "NICKEL":
      return 0.05;
    case "DIME":
      return 0.1;
    case "QUARTER":
      return 0.25;
    case "ONE":
      return 1;
    case "FIVE":
      return 5;
    case "TEN":
      return 10;
    case "TWENTY":
      return 20;
    case "ONE HUNDRED":
      return 100;
  }
};
function displayMR() {
  const middleDisplayer = document.querySelector(".screen-middle");
  const total = document.getElementById("total");
  total.textContent = price;

  const cidPArr = cid.map((item) => `<p>${item[0]}: ${item[1]}</p>`);
  const cidHTML = cidPArr.join("");
  middleDisplayer.innerHTML = cidHTML;
}
function purchase(cash) {
  const leftDisplayer = document.querySelector(".screen-left");
  let result = getChanges(cash);
  if (Array.isArray(result)) {
    result = result.map((item) => `<p>${item[0]}: ${item[1]}</p>`).join(" ");
  }
  leftDisplayer.innerHTML =
    `<p id='left-screen-title'><strong>Change For Customer</strong></p>` +
    result;
  displayMR();
}
document.getElementById("purchase-btn").addEventListener("click", () => {
  const cashInput = document.getElementById("cash");
  purchase(Number(cashInput.value));
  cashInput.value = "";
});
displayMR();
