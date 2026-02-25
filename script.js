document.addEventListener('DOMContentLoaded', () => {
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');
    const calculateBtn = document.getElementById('calculate-btn');

    const resultYears = document.getElementById('result-years');
    const resultMonths = document.getElementById('result-months');
    const resultDays = document.getElementById('result-days');

    const dayError = document.getElementById('day-error');
    const monthError = document.getElementById('month-error');
    const yearError = document.getElementById('year-error');

    function validateInput(day, month, year) {
        let isValid = true;
        const today = new Date();
        const inputDate = new Date(year, month - 1, day);

        // Reset errors
        [dayInput, monthInput, yearInput].forEach(input => input.classList.remove('error'));
        [dayError, monthError, yearError].forEach(error => error.textContent = '');

        if (!day) {
            dayError.textContent = 'This field is required';
            dayInput.classList.add('error');
            isValid = false;
        } else if (day < 1 || day > 31) {
            dayError.textContent = 'Must be a valid day';
            dayInput.classList.add('error');
            isValid = false;
        }

        if (!month) {
            monthError.textContent = 'This field is required';
            monthInput.classList.add('error');
            isValid = false;
        } else if (month < 1 || month > 12) {
            monthError.textContent = 'Must be a valid month';
            monthInput.classList.add('error');
            isValid = false;
        }

        if (!year) {
            yearError.textContent = 'This field is required';
            yearInput.classList.add('error');
            isValid = false;
        } else if (year > today.getFullYear()) {
            yearError.textContent = 'Must be in the past';
            yearInput.classList.add('error');
            isValid = false;
        }

        if (isValid) {
            // Check for valid date (e.g. Feb 30)
            if (inputDate.getDate() != day || inputDate.getMonth() != month - 1 || inputDate.getFullYear() != year) {
                dayError.textContent = 'Must be a valid date';
                [dayInput, monthInput, yearInput].forEach(input => input.classList.add('error'));
                isValid = false;
            } else if (inputDate > today) {
                yearError.textContent = 'Must be in the past';
                yearInput.classList.add('error');
                isValid = false;
            }
        }

        return isValid;
    }

    function calculateAge() {
        const d = parseInt(dayInput.value);
        const m = parseInt(monthInput.value);
        const y = parseInt(yearInput.value);

        if (!validateInput(d, m, y)) return;

        const today = new Date();
        const birthDate = new Date(y, m - 1, d);

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        animateValue(resultYears, years);
        animateValue(resultMonths, months);
        animateValue(resultDays, days);
    }

    function animateValue(obj, endValue) {
        let startValue = 0;
        let duration = 500;
        let startTimestamp = null;
        
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (endValue - startValue) + startValue);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    calculateBtn.addEventListener('click', calculateAge);

    // Support Enter key
    [dayInput, monthInput, yearInput].forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') calculateAge();
        });
    });
});
