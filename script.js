// ==========================================
// EXCHANGE RATES (Static, USD-based)
// ==========================================

const exchangeRates = {
    USD: 1.00,      // US Dollar (base)
    EUR: 0.92,      // Euro
    GBP: 0.79,      // British Pound
    DZD: 134.50,    // Algerian Dinar
    SAR: 3.75,      // Saudi Riyal
    AED: 3.67,      // UAE Dirham
    CAD: 1.36,      // Canadian Dollar
    JPY: 148.50,    // Japanese Yen
    CNY: 7.24,      // Chinese Yuan
    CHF: 0.88       // Swiss Franc
};

// ==========================================
// DOM ELEMENTS
// ==========================================

const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const swapBtn = document.getElementById('swapBtn');
const convertBtn = document.getElementById('convertBtn');
const resultContainer = document.getElementById('resultContainer');
const resultValue = document.getElementById('resultValue');
const resultDetail = document.getElementById('resultDetail');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');

// ==========================================
// LOCAL STORAGE KEYS
// ==========================================

const STORAGE_KEYS = {
    AMOUNT: 'currencyConverter_amount',
    FROM_CURRENCY: 'currencyConverter_fromCurrency',
    TO_CURRENCY: 'currencyConverter_toCurrency',
    THEME: 'currencyConverter_theme'
};

// ==========================================
// INITIALIZATION
// ==========================================

function init() {
    // Load saved data from localStorage
    loadSavedData();
    
    // Apply saved theme
    applySavedTheme();
    
    // Add event listeners
    addEventListeners();
}

// ==========================================
// LOAD SAVED DATA FROM LOCAL STORAGE
// ==========================================

function loadSavedData() {
    // Load amount
    const savedAmount = localStorage.getItem(STORAGE_KEYS.AMOUNT);
    if (savedAmount) {
        amountInput.value = savedAmount;
    }
    
    // Load from currency
    const savedFromCurrency = localStorage.getItem(STORAGE_KEYS.FROM_CURRENCY);
    if (savedFromCurrency) {
        fromCurrencySelect.value = savedFromCurrency;
    }
    
    // Load to currency
    const savedToCurrency = localStorage.getItem(STORAGE_KEYS.TO_CURRENCY);
    if (savedToCurrency) {
        toCurrencySelect.value = savedToCurrency;
    } else {
        // Set default to EUR if no saved value
        toCurrencySelect.value = 'EUR';
    }
}

// ==========================================
// SAVE DATA TO LOCAL STORAGE
// ==========================================

function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEYS.AMOUNT, amountInput.value);
    localStorage.setItem(STORAGE_KEYS.FROM_CURRENCY, fromCurrencySelect.value);
    localStorage.setItem(STORAGE_KEYS.TO_CURRENCY, toCurrencySelect.value);
}

// ==========================================
// THEME MANAGEMENT
// ==========================================

function applySavedTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// ==========================================
// EVENT LISTENERS
// ==========================================

function addEventListeners() {
    // Convert button click
    convertBtn.addEventListener('click', handleConvert);
    
    // Enter key in amount input
    amountInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleConvert();
        }
    });
    
    // Swap currencies button
    swapBtn.addEventListener('click', handleSwap);
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Save data on input change
    amountInput.addEventListener('input', saveToLocalStorage);
    fromCurrencySelect.addEventListener('change', saveToLocalStorage);
    toCurrencySelect.addEventListener('change', saveToLocalStorage);
}

// ==========================================
// CONVERSION LOGIC
// ==========================================

function handleConvert() {
    // Get input values
    const amount = parseFloat(amountInput.value);
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;
    
    // Validation
    if (!amount || amount <= 0) {
        showError('Please enter a valid amount greater than 0');
        return;
    }
    
    // Perform conversion
    const result = convertCurrency(amount, fromCurrency, toCurrency);
    
    // Display result
    displayResult(amount, fromCurrency, toCurrency, result);
    
    // Save to localStorage
    saveToLocalStorage();
}

function convertCurrency(amount, fromCurrency, toCurrency) {
    // Convert to USD first (base currency)
    const amountInUSD = amount / exchangeRates[fromCurrency];
    
    // Convert from USD to target currency
    const convertedAmount = amountInUSD * exchangeRates[toCurrency];
    
    return convertedAmount;
}

// ==========================================
// DISPLAY RESULT
// ==========================================

function displayResult(amount, fromCurrency, toCurrency, result) {
    // Format numbers to 2 decimal places
    const formattedAmount = amount.toFixed(2);
    const formattedResult = result.toFixed(2);
    
    // Calculate exchange rate
    const rate = (result / amount).toFixed(4);
    
    // Update result display
    resultValue.textContent = `${formattedResult} ${toCurrency}`;
    resultDetail.textContent = `${formattedAmount} ${fromCurrency} = ${formattedResult} ${toCurrency} (Rate: ${rate})`;
    
    // Show result container with animation
    resultContainer.classList.add('show');
}

function showError(message) {
    resultValue.textContent = 'Error';
    resultDetail.textContent = message;
    resultContainer.classList.add('show');
}

// ==========================================
// SWAP CURRENCIES
// ==========================================

function handleSwap() {
    // Get current values
    const fromValue = fromCurrencySelect.value;
    const toValue = toCurrencySelect.value;
    
    // Swap the values
    fromCurrencySelect.value = toValue;
    toCurrencySelect.value = fromValue;
    
    // Save to localStorage
    saveToLocalStorage();
    
    // If result is showing, re-calculate
    if (resultContainer.classList.contains('show')) {
        handleConvert();
    }
}

// ==========================================
// START THE APP
// ==========================================

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}