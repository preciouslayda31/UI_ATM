let balance = 50000;
let pin = "1031";
let pendingWithdrawal = 0;
let lastTransaction = "Balance Inquiry";
let lastAmount = 0;
let errorReturnScreen = "menu";

function showScreen(screenId) {
    document.querySelectorAll(".panel").forEach(function(panel) {
        panel.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
    window.scrollTo(0, 0);
}

function showError(message, returnScreen) {
    errorReturnScreen = returnScreen;
    document.getElementById("errorText").textContent = message;
    showScreen("error");
}

function retryError() {
    showScreen(errorReturnScreen);
}

function login() {
    let enteredPin = document.getElementById("pinInput").value;

    if (enteredPin === pin) {
        document.getElementById("pinError").textContent = "";
        document.getElementById("pinInput").value = "";
        showScreen("menu");
    } else {
        document.getElementById("pinInput").value = "";
        showError("Incorrect PIN. Please try again.", "pin");
    }
}

function updateBalance() {
    document.getElementById("balanceText").textContent =
        "₱" + balance.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
}

function showBalance() {
    updateBalance();
    lastTransaction = "Balance Inquiry";
    lastAmount = 0;
    document.getElementById("receiptMessage").textContent =
        "Your balance inquiry was successful.";
    showScreen("balance");
}

function withdraw(amount) {
    let message = document.getElementById("withdrawMessage");

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        message.textContent = "Please enter a valid amount.";
        return;
    }

    if (amount > balance) {
        message.textContent = "Insufficient funds. Please select a lower amount.";
        return;
    }

    pendingWithdrawal = amount;

    document.getElementById("pendingAmount").textContent =
        "₱" + amount.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    document.getElementById("confirmBalance").textContent =
        "Remaining balance: ₱" +
        (balance - amount).toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    message.textContent = "";
    showScreen("withdrawConfirm");
}

function customWithdraw() {
    let amount = Number(document.getElementById("otherAmount").value);
    withdraw(amount);
    document.getElementById("otherAmount").value = "";
}

function confirmWithdrawal() {
    if (pendingWithdrawal <= 0 || pendingWithdrawal > balance) {
        showError("Unable to complete this withdrawal.", "withdraw");
        return;
    }

    balance -= pendingWithdrawal;
    lastTransaction = "Cash Withdrawal";
    lastAmount = pendingWithdrawal;

    pendingWithdrawal = 0;

    updateBalance();

    document.getElementById("receiptMessage").textContent =
        "Your withdrawal was successful.";

    showScreen("receipt");
}

function cancelWithdrawal() {
    pendingWithdrawal = 0;
    showScreen("withdraw");
}

function depositMoney() {
    let amount = Number(document.getElementById("depositAmount").value);
    let message = document.getElementById("depositMessage");

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        message.textContent = "Please enter a valid amount.";
        return;
    }

    balance += amount;
    lastTransaction = "Cash Deposit";
    lastAmount = amount;

    updateBalance();

    message.textContent =
        "Deposit successful! Amount: ₱" + amount.toLocaleString("en-PH");

    document.getElementById("depositAmount").value = "";
}

function transferMoney() {
    let account = document.getElementById("account").value.trim();
    let amount = Number(document.getElementById("transferAmount").value);
    let message = document.getElementById("transferMessage");

    if (!/^\d{6,12}$/.test(account)) {
        message.textContent = "Enter a valid 6 to 12 digit account number.";
        return;
    }

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        message.textContent = "Please enter a valid transfer amount.";
        return;
    }

    if (amount > balance) {
        message.textContent = "Insufficient funds.";
        return;
    }

    balance -= amount;
    lastTransaction = "Fund Transfer";
    lastAmount = amount;

    updateBalance();

    message.textContent =
        "Transfer successful! Amount: ₱" + amount.toLocaleString("en-PH");

    document.getElementById("account").value = "";
    document.getElementById("transferAmount").value = "";
}

function changePIN() {
    let oldPin = document.getElementById("oldPin").value;
    let newPin = document.getElementById("newPin").value;
    let confirmPin = document.getElementById("confirmPin").value;
    let message = document.getElementById("pinMessage");

    if (oldPin !== pin) {
        message.textContent = "Current PIN is incorrect.";
        return;
    }

    if (!/^\d{4}$/.test(newPin)) {
        message.textContent = "New PIN must contain exactly 4 digits.";
        return;
    }

    if (newPin !== confirmPin) {
        message.textContent = "PIN confirmation does not match.";
        return;
    }

    pin = newPin;
    message.textContent = "PIN successfully changed.";

    document.getElementById("oldPin").value = "";
    document.getElementById("newPin").value = "";
    document.getElementById("confirmPin").value = "";
}

function printReceipt() {
    let receipt =
        "PML BANK RECEIPT\n\n" +
        "Transaction: " + lastTransaction + "\n" +
        "Transaction Amount: ₱" +
        lastAmount.toLocaleString("en-PH") + "\n" +
        "Available Balance: ₱" +
        balance.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }) +
        "\n\nThank you for banking with PML BANK!";

    alert(receipt);
    showScreen("menu");
}

function restart() {
    balance = 50000;
    pin = "1031";
    pendingWithdrawal = 0;
    lastTransaction = "Balance Inquiry";
    lastAmount = 0;

    document.querySelectorAll("input").forEach(function(input) {
        input.value = "";
    });

    document.querySelectorAll(".message").forEach(function(message) {
        message.textContent = "";
    });

    updateBalance();
    showScreen("welcome");
}

document.addEventListener("DOMContentLoaded", function() {
    updateBalance();

    document.getElementById("pinInput").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            login();
        }
    });
});
