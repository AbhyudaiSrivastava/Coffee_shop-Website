// JavaScript for the order and contact forms

// ORDER PAGE
const orderForm = document.getElementById("orderForm");

if (orderForm) {
  const itemSelect = document.getElementById("item");
  const quantityInput = document.getElementById("quantity");
  const totalText = document.getElementById("total");
  const orderMessage = document.getElementById("orderMessage");

  // Calculate and display the total whenever the item or quantity changes.
  function updateTotal() {
    const selectedOption = itemSelect.options[itemSelect.selectedIndex];
    const price = Number(selectedOption.dataset.price) || 0;
    const quantity = Number(quantityInput.value) || 0;
    totalText.textContent = "₹" + (price * quantity);
  }

  itemSelect.addEventListener("change", updateTotal);
  quantityInput.addEventListener("input", updateTotal);

  orderForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop the page from refreshing.

    const customerName = document.getElementById("customerName").value.trim();
    const selectedItem = itemSelect.value;
    const quantity = quantityInput.value;
    const total = totalText.textContent;

    orderMessage.textContent =
      "Thanks, " + customerName + "! Your order for " +
      quantity + " " + selectedItem + " has been noted. Total: " + total + ".";
    orderForm.reset();
    updateTotal();
  });

  updateTotal();
}

// CONTACT PAGE
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.getElementById("contactName").value.trim();
    document.getElementById("contactMessage").textContent =
      "Thank you, " + customerName + "! Your message has been recorded.";
    contactForm.reset();
  });
}
