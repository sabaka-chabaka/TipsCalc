const button = document.querySelector('#submit');
const bill = document.querySelector('#billAmount');
const tip = document.querySelector('#tipPercentage');
const res = document.querySelector('#result');

button.addEventListener("click", (event) => {
    event.preventDefault();

    const billValue = parseFloat(bill.value);
    const tipValue = parseFloat(tip.value);

    if (!isNaN(billValue) && !isNaN(tipValue)) {
        const totalTip = (billValue * tipValue) / 100;

        res.value = totalTip.toFixed(2);
    } else {
        res.value = "Ошибка ввода";
    }
});
