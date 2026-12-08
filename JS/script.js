let prices = [150, 0, 45, 320, 0, 85];
let rawTotal = 0;
let discount = 0;
let toPay = 0;
let cash = 0;
let change = 0;

let chipsBox = document.getElementById("cartChips");
for (let i = 0; i < prices.length; i++) {
  let span = document.createElement("span");
  if (prices[i] === 0) {
    span.className = "px-3 py-1 bg-slate-100 text-slate-400 line-through rounded-lg text-xs font-mono font-semibold";
    span.textContent = "0 грн";
  } else {
    span.className = "px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-mono font-semibold";
    span.textContent = prices[i] + " грн";
  }
  chipsBox.appendChild(span);
}

function calculateCart() {
  rawTotal = 0;
  let receiptList = document.getElementById("receiptItems");
  receiptList.innerHTML = "";

  for (let i = 0; i < prices.length; i++) {
    if (prices[i] === 0) {
      continue;
    }
    let priceWithTax = prices[i] * 1.2;
    rawTotal = rawTotal + priceWithTax;

    let row = document.createElement("div");
    row.className = "flex justify-between";
    row.innerHTML = "<span>Товар " + (i + 1) + "</span><span>" + priceWithTax.toFixed(2) + " грн</span>";
    receiptList.appendChild(row);
  }

  rawTotal = Math.round(rawTotal * 100) / 100;
  toPay = rawTotal;

  console.log("Сума чека з ПДВ: " + rawTotal);

  document.getElementById("receiptRawTotal").textContent = rawTotal.toFixed(2) + " грн";
  document.getElementById("receiptToPay").textContent = toPay.toFixed(2) + " грн";

  document.getElementById("btnApplyBonuses").disabled = false;
  document.getElementById("btnValidateCash").disabled = false;

  checkPromo("SALE-2026-UA");
}

function checkPromo(code) {
  let letters = 0;
  let numbers = 0;
  let isOk = true;

  for (let char of code) {
    if (char === "-") {
      continue;
    }
    if (char >= "0" && char <= "9") {
      numbers++;
    } else if ((char >= "A" && char <= "Z") || (char >= "a" && char <= "z")) {
      letters++;
    } else {
      console.log("Помилка! Заборонений символ: " + char);
      isOk = false;
      break;
    }
  }

  if (isOk) {
    console.log("Промокод вірний. Літер: " + letters + ", цифр: " + numbers);
  }
}

function applyBonuses() {
  let balance = Number(document.getElementById("bonusBalanceInput").value);
  let step = 50;
  let maxDiscount = rawTotal * 0.5;
  discount = 0;

  let logBox = document.getElementById("bonusStepsContainer");
  logBox.innerHTML = "";
  logBox.classList.remove("hidden");

  while (balance >= step && discount + step <= maxDiscount) {
    balance = balance - step;
    discount = discount + step;

    let p = document.createElement("p");
    p.textContent = "Списано 50 балів. Знижка: " + discount + " грн. Залишок балів: " + balance;
    logBox.appendChild(p);
  }

  toPay = rawTotal - discount;
  console.log("До сплати після бонусів: " + toPay);

  document.getElementById("bonusBalanceInput").value = balance;
  document.getElementById("receiptDiscount").textContent = "-" + discount.toFixed(2) + " грн";
  document.getElementById("receiptToPay").textContent = toPay.toFixed(2) + " грн";
  document.getElementById("btnApplyBonuses").disabled = true;
}

function validateCashInput() {
  let input = document.getElementById("cashInput");
  let msg = document.getElementById("validationMsg");
  let val = input.value;
  let isGood = false;

  do {
    if (val === "" || isNaN(Number(val)) || Number(val) < toPay) {
      val = prompt("Введіть суму не менше " + toPay.toFixed(2) + " грн:");
      if (val === null) {
        return;
      }
    }

    if (val !== "" && !isNaN(Number(val)) && Number(val) >= toPay) {
      isGood = true;
    }
  } while (!isGood);

  cash = Number(val);
  input.value = cash;
  msg.textContent = "Готівку прийнято: " + cash.toFixed(2) + " грн";

  document.getElementById("receiptCash").textContent = cash.toFixed(2) + " грн";
  document.getElementById("btnCalculateChange").disabled = false;
}

function calculateChange() {
  change = cash - toPay;
  document.getElementById("receiptChange").textContent = change.toFixed(2) + " грн";

  let resultBox = document.getElementById("banknotesResult");
  resultBox.innerHTML = "";

  let money = [500, 200, 100, 50, 20, 10, 5, 2, 1];
  let rest = Math.round(change);
  let i = 0;

  while (rest > 0 && i < money.length) {
    let bill = money[i];
    let count = Math.floor(rest / bill);

    if (count > 0) {
      rest = rest % bill;
      console.log(bill + " грн: " + count + " шт.");

      let div = document.createElement("div");
      div.className = "p-2 bg-purple-50 border border-purple-200 rounded-xl text-center text-xs font-bold";
      div.textContent = bill + " грн x " + count;
      resultBox.appendChild(div);
    }

    i++;
  }
}

function resetAll() {
  rawTotal = 0;
  discount = 0;
  toPay = 0;
  cash = 0;
  change = 0;

  document.getElementById("bonusBalanceInput").value = 310;
  document.getElementById("bonusStepsContainer").classList.add("hidden");
  document.getElementById("cashInput").value = "";
  document.getElementById("validationMsg").textContent = "";
  document.getElementById("banknotesResult").innerHTML = "";
  document.getElementById("receiptItems").innerHTML = '<p class="text-slate-400 italic">Натисніть "Розрахувати кошик"...</p>';
  document.getElementById("receiptRawTotal").textContent = "0.00 грн";
  document.getElementById("receiptDiscount").textContent = "-0.00 грн";
  document.getElementById("receiptToPay").textContent = "0.00 грн";
  document.getElementById("receiptCash").textContent = "0.00 грн";
  document.getElementById("receiptChange").textContent = "0.00 грн";

  document.getElementById("btnApplyBonuses").disabled = true;
  document.getElementById("btnValidateCash").disabled = true;
  document.getElementById("btnCalculateChange").disabled = true;
}
