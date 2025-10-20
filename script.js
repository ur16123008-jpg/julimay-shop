function addTransaction(containerId, amount, status = "Ожидание", dateStr = new Date().toLocaleString('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
})) {
  const container = document.getElementById(containerId);
  const div = document.createElement('div');
  div.className = "transaction-item";
  div.innerHTML = `
    <div>
      <div class="amount">${amount} ⭐</div>
      <div class="date">${dateStr}</div>
    </div>
    <div class="status ${status === "Оплачено" ? "paid" : status === "Отмена" ? "canceled" : "waiting"}">
      ${status}
    </div>
  `;
  container.prepend(div);
}

const buyBtn = document.getElementById('buyBtn');
if (buyBtn) {
  buyBtn.addEventListener('click', () => {
    const amountInput = document.getElementById('amount');
    const amount = parseInt(amountInput.value);
    if (!amount || amount < 50) {
      alert("Введите число ≥ 50");
      return;
    }
    addTransaction("depositTransactions", amount, "Оплачено");
    amountInput.value = "";
    if (document.getElementById('balance')) {
      const currentBalance = parseInt(document.getElementById('balance').textContent);
      document.getElementById('balance').textContent = currentBalance + amount;
    }
  });
}

const withdrawBtn = document.getElementById('withdrawBtn');
if (withdrawBtn) {
  withdrawBtn.addEventListener('click', () => {
    if (!amount || amount <= 0) return;
    addTransaction("withdrawTransactions", amount, "Ожидание");
    alert("Запрос на вывод добавлен!");
  });
}

if (window.location.pathname.includes('profile.html')) {
  addTransaction("depositTransactions", 100, "Оплачено", "17.10.2025, 15:59");
  addTransaction("withdrawTransactions", 50, "Ожидание", "17.10.2025, 15:59");
}

