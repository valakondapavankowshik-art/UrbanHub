document.addEventListener('DOMContentLoaded', () => {

    // --- 1. SEARCH LOGIC ---
    const searchBtn = document.getElementById('searchBtn');
    const locationInput = document.getElementById('locationInput');
    const resultsSection = document.getElementById('resultsSection');
    const displayLocation = document.getElementById('displayLocation');
    const dynamicCities = document.querySelectorAll('.dynamic-city');

    if (searchBtn && locationInput) {
        const performSearch = () => {
            const city = locationInput.value.trim();
            if (city === "") return alert("Please enter a city! 🌍");

            resultsSection.style.display = 'block';
            displayLocation.textContent = city;
            dynamicCities.forEach(span => span.textContent = city);
            resultsSection.scrollIntoView({ behavior: 'smooth' });
        };

        searchBtn.addEventListener('click', performSearch);
        locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }

    // --- 2. EXPLORE PAGE: HOTEL BOOKING & SUCCESS MODAL ---
    const paymentModal = document.getElementById('paymentModal');
    const paymentForm = document.getElementById('paymentForm');
    const successModal = document.getElementById('successModal');
    const successAmountDisplay = document.getElementById('successAmountDisplay');
    const checkinInput = document.getElementById('checkinDate');
    const checkoutInput = document.getElementById('checkoutDate');
    const priceCalculator = document.getElementById('priceCalculator');
    const calcTotal = document.getElementById('calcTotal');
    let currentHotelPrice = 0;

    if (paymentModal) {
        // Set min date to today
        const today = new Date().toISOString().split('T')[0];
        if (checkinInput) checkinInput.min = today;

        // Open Modal
        document.querySelectorAll('.book-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.detailed-info');
                document.getElementById('modalHotelName').textContent = card.querySelector('h3').textContent;
                const priceText = card.querySelector('.price').textContent;
                currentHotelPrice = parseInt(priceText.replace(/[^0-9]/g, ''));

                if (checkinInput) checkinInput.value = '';
                if (checkoutInput) { checkoutInput.value = ''; checkoutInput.disabled = true; }
                if (priceCalculator) priceCalculator.style.display = 'none';

                paymentModal.style.display = 'flex';
            });
        });

        // Date Logic & Price Calculation
        const calculateTotal = () => {
            if (checkinInput.value && checkoutInput.value) {
                const inDate = new Date(checkinInput.value);
                const outDate = new Date(checkoutInput.value);
                const nights = Math.ceil((outDate - inDate) / (1000 * 3600 * 24));

                if (nights > 0) {
                    const total = nights * currentHotelPrice;
                    document.getElementById('calcNights').textContent = `${nights} Night${nights > 1 ? 's' : ''}`;
                    document.getElementById('calcRate').textContent = `₹${currentHotelPrice.toLocaleString()} / night`;
                    calcTotal.textContent = `₹${total.toLocaleString()}`;
                    priceCalculator.style.display = 'block';
                }
            }
        };

        if (checkinInput && checkoutInput) {
            checkinInput.addEventListener('change', function() {
                if (this.value) {
                    checkoutInput.disabled = false;
                    let minCheckout = new Date(this.value);
                    minCheckout.setDate(minCheckout.getDate() + 1);
                    checkoutInput.min = minCheckout.toISOString().split('T')[0];
                    if (checkoutInput.value && checkoutInput.value <= this.value) checkoutInput.value = '';
                    calculateTotal();
                } else {
                    checkoutInput.disabled = true;
                    priceCalculator.style.display = 'none';
                }
            });
            checkoutInput.addEventListener('change', calculateTotal);
        }

        // Handle Submission
        paymentForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            if (successAmountDisplay) successAmountDisplay.textContent = calcTotal.textContent;
            paymentModal.style.display = 'none';
            if (successModal) successModal.style.display = 'flex';
            paymentForm.reset();
        });

        document.getElementById('closeModal')?.addEventListener('click', () => paymentModal.style.display = 'none');
        document.getElementById('closeSuccessBtn')?.addEventListener('click', () => successModal.style.display = 'none');
    }

    // --- 3. VEHICLE RENTALS ---
    document.querySelectorAll('.rent-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = 'Unlocked! 🔓';
            this.style.backgroundColor = 'var(--neon-green)';
            this.style.color = 'black';
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
                this.style.color = '';
            }, 3000);
        });
    });

    // --- 4. FOOD CART & DELIVERY LOGIC (food.html) ---
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    if (addToCartBtns.length > 0) {
        let cart = [];
        let cartTotal = 0;
        const cartModal = document.getElementById('cartModal');
        const paymentModalFood = document.getElementById('paymentModalFood');
        const deliveryModal = document.getElementById('deliveryModal');
        const paymentFormFood = document.getElementById('paymentFormFood');

        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                cart.push({ name: this.getAttribute('data-name'), price: parseInt(this.getAttribute('data-price')) });
                cartTotal += parseInt(this.getAttribute('data-price'));
                document.getElementById('cartCount').textContent = cart.length;
                this.textContent = 'Added! ✓';
                this.style.backgroundColor = 'var(--neon-red)';
                this.style.color = 'white';
                setTimeout(() => {
                    this.textContent = 'Add to Cart';
                    this.style.backgroundColor = '';
                    this.style.color = '';
                }, 1500);
            });
        });

        document.getElementById('cartBtn')?.addEventListener('click', () => {
            const container = document.getElementById('cartItemsContainer');
            container.innerHTML = cart.length === 0 ? '<p>Cart is empty.</p>' : '';
            cart.forEach(item => container.innerHTML += `<div class="cart-item"><span>${item.name}</span><span>₹${item.price}</span></div>`);
            document.getElementById('cartTotalDisplay').textContent = `₹${cartTotal}`;
            cartModal.style.display = 'flex';
        });

        document.getElementById('proceedToPaymentBtn')?.addEventListener('click', () => {
            if (cart.length > 0) {
                cartModal.style.display = 'none';
                document.getElementById('foodPaymentTotal').textContent = `₹${cartTotal}`;
                paymentModalFood.style.display = 'flex';
            } else alert("Add some food first! 🍔");
        });

        paymentFormFood?.addEventListener('submit', (e) => {
            e.preventDefault();
            paymentModalFood.style.display = 'none';
            deliveryModal.style.display = 'flex';
            cart = []; cartTotal = 0;
            document.getElementById('cartCount').textContent = '0';
            paymentFormFood.reset();
        });

        document.getElementById('closeCartModal')?.addEventListener('click', () => cartModal.style.display = 'none');
        document.getElementById('closePaymentModalFood')?.addEventListener('click', () => paymentModalFood.style.display = 'none');
    }

    // --- 5. JOBS DASHBOARD & TIMER (jobs.html) ---
    const timerDisplay = document.getElementById('timerDisplay');
    if (timerDisplay) {
        let walletBalance = 2480;
        let sec = 0, min = 0, hr = 0, interval = null, rate = 0;

        const startBtn = document.getElementById('startTimer');
        const earningsDisplay = document.getElementById('todayEarnings');
        const navWallet = document.getElementById('navWalletBalance');
        const mainWallet = document.getElementById('mainWalletBalance');
        const jobModal = document.getElementById('jobSuccessModal');

        const updateWalletUI = () => {
            if (navWallet) navWallet.innerHTML = `<i class="fas fa-rupee-sign"></i> ${walletBalance.toLocaleString()}`;
            if (mainWallet) mainWallet.textContent = `₹${walletBalance.toLocaleString()}`;
        };

        const updateClock = () => {
            timerDisplay.textContent = `${String(hr).padStart(2,'0')}:${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
            earningsDisplay.textContent = `₹${Math.round((hr + (min/60) + (sec/3600)) * rate)}`;
        };

        startBtn?.addEventListener('click', () => {
            if (rate === 0) return alert("Accept a job first!");
            if (!interval) {
                startBtn.style.backgroundColor = 'var(--neon-green)';
                interval = setInterval(() => {
                    sec++; if (sec >= 60) { sec = 0; min++; } if (min >= 60) { min = 0; hr++; }
                    updateClock();
                }, 1000);
            }
        });

        document.getElementById('stopTimer')?.addEventListener('click', () => {
            clearInterval(interval); interval = null;
            let earned = Math.round((hr + (min/60) + (sec/3600)) * rate);
            if (earned > 0) {
                walletBalance += earned;
                updateWalletUI();
                alert(`Shift Ended! You earned ₹${earned}`);
            }
            sec = 0; min = 0; hr = 0; rate = 0;
            updateClock();
            startBtn.style.backgroundColor = '';
        });

        document.querySelectorAll('.apply-job-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.getElementById('jobSuccessMessage').textContent = `Applied for ${this.getAttribute('data-title')}!`;
                jobModal.style.display = 'flex';
                this.disabled = true;
                this.textContent = 'Applied ✓';
            });
        });

        document.getElementById('directAcceptBtn')?.addEventListener('click', function() {
            rate = 300;
            document.getElementById('currentRateDisplay').textContent = "300";
            document.getElementById('activeJobTitle').textContent = "Working: Infosys IT Support";
            this.textContent = 'Accepted';
        });
    }
});
function showOTPSection() {
    const phone = document.getElementById('phone').value;
    if(phone.length < 10) return alert("Enter valid phone");

    document.getElementById('phone-section').style.display = 'none';
    document.getElementById('otp-section').style.display = 'block';
    document.getElementById('form-instruction').innerText = `Code sent to ${phone}`;
}

// Auto-focus next input
const inputs = document.querySelectorAll('.otp-box');
inputs.forEach((input, index) => {
    input.addEventListener('keyup', (e) => {
        if (e.key >= 0 && e.key <= 9) {
            if (index < inputs.length - 1) inputs[index + 1].focus();
        } else if (e.key === "Backspace") {
            if (index > 0) inputs[index - 1].focus();
        }
    });
});
// ==========================================
    // LIGHT / DARK MODE THEME TOGGLE
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // 1. Check browser memory to see if they already picked Light Mode
    if (localStorage.getItem('urbanTheme') === 'light') {
        body.classList.replace('dark-theme', 'light-theme');
        if(themeToggle) themeToggle.textContent = '🌙';
    } else {
        body.classList.add('dark-theme'); // Default is dark
    }

    // Wclick the button
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('dark-theme')) {
                // Switch to Light Mode
                body.classList.replace('dark-theme', 'light-theme');
                localStorage.setItem('urbanTheme', 'light'); // Save to memory
                themeToggle.textContent = '🌙'; // Change icon to moon
            } else {
                // Switch to Dark Mode
                body.classList.replace('light-theme', 'dark-theme');
                localStorage.setItem('urbanTheme', 'dark'); // Save to memory
                themeToggle.textContent = '☀️'; // Change icon to sun
            }
        });
    }
    document.getElementById('loginForm').addEventListener('submit', function(event) {
    // 1. Stop the form from submitting/refreshing the page instantly
    event.preventDefault();

    // 2. Grab the values the user typed in (and remove extra spaces with .trim())
    const usernameInput = document.getElementById('username').value.trim();
    const passwordInput = document.getElementById('password').value.trim();

    // 3. Check if either field is completely empty
    if (usernameInput === '' || passwordInput === '') {
        // Trigger the warning alert
        alert('⚠️ Please enter both your username and password before logging in.');
    } else {
        // If details are entered, send them to the explore page!
        window.location.href = 'explore.html';
    }
});