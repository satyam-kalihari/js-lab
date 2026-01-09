function reverseNumber(num) {
  return parseInt(num.toString().split("").reverse().join(""));
}

const isPalindrome = function (num) {
  return num === reverseNumber(num);
};

const displayResult = (num, reversed, isPal) => {
  document.getElementById("originalNumber").textContent = `Original: ${num}`;
  document.getElementById(
    "reversedNumber"
  ).textContent = `Reversed: ${reversed}`;
  document.getElementById("isPalindrome").innerHTML = `Is Palindrome: ${
    isPal ? '<span class="yes">Yes</span>' : '<span class="no">No</span>'
  }`;
};

document.getElementById("checkButton").addEventListener("click", function () {
  const inputNumber = parseInt(document.getElementById("numberInput").value);

  if (isNaN(inputNumber)) {
    alert("Please enter a valid number!");
    return;
  }

  const reversed = reverseNumber(inputNumber);
  const isPal = isPalindrome(inputNumber);

  displayResult(inputNumber, reversed, isPal);
});

window.onload = function () {
  const initialNumber = 2299222;
  const reversed = reverseNumber(initialNumber);
  const isPal = isPalindrome(initialNumber);

  displayResult(initialNumber, reversed, isPal);
};
