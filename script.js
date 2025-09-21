//! selecting elements
const billAmount = document.getElementById("billAmount");
const serviceRatings = document.getElementById("service");
const numberOfPeople = document.getElementById("people");

const calculateBtn = document.getElementById("calculateBtn");

const totalAmount = document.getElementById("totalAmount");
const totalBill = document.getElementById("totalBill");
const perPerson = document.getElementById("perPerson");
const TipPerPerson = document.getElementById("TipPerPerson");

//! adding event listener
calculateBtn.addEventListener("click", () => {
  const bill = parseFloat(billAmount.value);
  const service = parseFloat(serviceRatings.value);
  const People = parseInt(numberOfPeople.value);
  // console.log(bill, service, People);
  if (bill <= 0 || isNaN(bill) || People <= 0) {
    alert("input valid details");
  }

  const tipAmount = bill * service;
  const totalBillAmount = bill + tipAmount;
  const tipPerPersonValue = tipAmount / People;
  const totalPerPersonValue = totalBillAmount / People;

  totalAmount.textContent = tipAmount.toFixed(2);
  totalBill.textContent = totalBillAmount.toFixed(2);
  perPerson.textContent = totalPerPersonValue.toFixed(2);
  TipPerPerson.textContent = tipPerPersonValue.toFixed(2);
});
