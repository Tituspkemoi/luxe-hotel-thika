window.addEventListener('DOMContentLoaded', () => {
    // --- 1. GRAB DATA FROM URL ---
    const params = new URLSearchParams(window.location.search);
    const roomType = params.get('room');
    const roomPrice = params.get('price');
    const checkInDate = params.get('date') || "Not selected";

    // --- 2. UPDATE THE UI ---
    // Targets the bold text in your summary lines
    const summaryLines = document.querySelectorAll('.summary-line strong');
    const priceDisplay = document.querySelector('.price');

    if (roomType && summaryLines[0]) {
        summaryLines[0].textContent = roomType;
    }
    
    if (checkInDate && summaryLines[1]) {
        summaryLines[1].textContent = checkInDate;
    }

    if (roomPrice && priceDisplay) {
        // Updated to use Ksh to match your Thika location!
        priceDisplay.textContent = `Ksh ${parseInt(roomPrice).toLocaleString()}`;
    }

    // --- 3. CARD FORMATTING ---
    const cardInput = document.getElementById('card-num');
    const expiryInput = document.getElementById('expiry');
    const cvvInput = document.getElementById('cvv');

    if (cardInput) {
        cardInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = "";
            for (let i = 0; i < value.length; i++) {
                if (i > 0 && i % 4 === 0) formattedValue += " ";
                formattedValue += value[i];
            }
            e.target.value = formattedValue;
        });
    }

    if (expiryInput) {
        expiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                e.target.value = value.slice(0, 2) + '/' + value.slice(2, 4);
            } else {
                e.target.value = value;
            }
        });
    }

    if (cvvInput) {
        cvvInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }

    // --- 4. SUCCESS MODAL LOGIC ---
    const paymentForm = document.getElementById('payment-form');
    const successModal = document.getElementById('success-modal');
    const userNameDisplay = document.getElementById('user-name-display');

    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const guestName = document.getElementById('full-name').value;
            if (userNameDisplay) userNameDisplay.textContent = guestName;
            if (successModal) successModal.style.display = 'flex';
        });
    }

    // --- 5. PRINT RECEIPT LOGIC ---
    const printBtn = document.getElementById('print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            document.getElementById('print-room').textContent = roomType || "Room";
            document.getElementById('print-date').textContent = checkInDate;
            window.print();
        });
    }
});