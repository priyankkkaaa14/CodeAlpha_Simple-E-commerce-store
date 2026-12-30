
const money = amount =>
    Number(amount).toLocaleString("en-IN");

// REGISTER DEMO

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const password =
            document.getElementById("regPassword").value;

        const confirm =
            document.getElementById("confirmPassword").value;

        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        alert("Registration form validated successfully! 💗");

        window.location.href = "login.html";
    });
}

// LOGIN DEMO

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Demo login successful! Welcome to Shopora 💜");

        window.location.href = "index.html";
    });
}

// CHECKOUT ORDER SUMMARY

const checkoutItems = document.getElementById("checkout-items");

if (checkoutItems) {

    let cart = [];

    try {
        cart = JSON.parse(
            localStorage.getItem("shoporaCart") || "[]"
        );
    } catch {
        cart = [];
    }

    let total = 0;

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty!</p>";
    } else {
        checkoutItems.innerHTML = cart.map(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;

            return `
                <div class="checkout-product">
                    <span>${item.name} × ${item.quantity}</span>
                    <strong>₹${money(subtotal)}</strong>
                </div>
            `;
        }).join("");
    }

    document.getElementById("checkout-total").textContent =
        money(total);

    const checkoutForm =
        document.getElementById("checkoutForm");

    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        alert(
            "Your demo order has been placed successfully! 💗\n" +
            "Total: ₹" + money(total)
        );

        localStorage.removeItem("shoporaCart");

        window.location.href = "index.html";
    });
}
