(() => {
  'use strict';

  // Values represent released capacity, not an automatic reduction in payroll.
  function calculate(values) {
    const monthlyManualValue = values.employees * values.hoursPerEmployee * values.hourlyEmployeeCost;
    const releasedCapacity = values.employees * values.hoursPerEmployee * values.reductionPercentage / 100;
    const grossMonthlyBenefit = releasedCapacity * values.hourlyEmployeeCost;
    const netMonthlyBenefit = grossMonthlyBenefit - values.monthlyOperatingCost;
    return {
      currentAnnual: monthlyManualValue * 12,
      releasedCapacity,
      annualBenefit: netMonthlyBenefit * 12,
      payback: netMonthlyBenefit > 0 ? values.initialInvestment / netMonthlyBenefit : null,
      firstYearBenefit: netMonthlyBenefit * 12 - values.initialInvestment
    };
  }

  for (const calculator of document.querySelectorAll('[data-economics-calculator]')) {
    const form = calculator.querySelector('[data-calculator-form]');
    const status = calculator.querySelector('[data-calculator-status]');
    const fields = [...form.querySelectorAll('[data-field]')];
    const values = {};
    const currency = new Intl.NumberFormat(calculator.dataset.locale, {
      style: 'currency', currency: calculator.dataset.currency, maximumFractionDigits: 0
    });
    const number = new Intl.NumberFormat(calculator.dataset.locale, { maximumFractionDigits: 2 });
    const months = new Intl.NumberFormat(calculator.dataset.locale, {
      minimumFractionDigits: 1, maximumFractionDigits: 1
    });
    let announcement;

    function announce(message) {
      clearTimeout(announcement);
      announcement = setTimeout(() => { status.textContent = message; }, 600);
    }

    function updateResults() {
      const results = calculate(values);
      for (const [key, value] of Object.entries(results)) {
        const target = calculator.querySelector(`[data-result="${key}"]`);
        if (key === 'payback') {
          target.textContent = value === null ? calculator.dataset.noPayback : `${months.format(value)} ${calculator.dataset.months}`;
        } else if (key === 'releasedCapacity') {
          target.textContent = `${number.format(value)} ${calculator.dataset.hours}`;
        } else {
          target.textContent = currency.format(value);
        }
        if (['annualBenefit', 'firstYearBenefit', 'payback'].includes(key)) {
          const positive = key === 'payback' ? value !== null : value > 0;
          target.closest('[data-result-card]').dataset.outcome = positive ? 'positive' : 'nonpositive';
        }
      }
    }

    function markValid(field, valid) {
      const input = field.querySelector('[data-number]');
      input.setCustomValidity(valid ? '' : calculator.dataset.invalid);
      input.setAttribute('aria-invalid', String(!valid));
      field.querySelector('[data-error]').hidden = valid;
    }

    function sync(field, value) {
      const range = field.querySelector('[data-range]');
      const numeric = field.querySelector('[data-number]');
      range.value = String(value);
      numeric.value = String(value);
      values[field.dataset.field] = value;
      range.setAttribute('aria-valuetext', field.dataset.kind === 'currency' ? currency.format(value) : number.format(value));
      markValid(field, true);
      updateResults();
    }

    // Initialise every value before calculating any results.
    for (const field of fields) values[field.dataset.field] = Number(field.querySelector('[data-range]').defaultValue);
    for (const field of fields) {
      const range = field.querySelector('[data-range]');
      const numeric = field.querySelector('[data-number]');
      range.addEventListener('input', () => {
        sync(field, range.valueAsNumber);
        announce(calculator.dataset.updated);
      });
      numeric.addEventListener('input', () => {
        // Clear custom errors first so native bounds/step validation can run.
        numeric.setCustomValidity('');
        const valid = numeric.validity.valid && Number.isFinite(numeric.valueAsNumber);
        markValid(field, valid);
        if (valid) {
          sync(field, numeric.valueAsNumber);
          announce(calculator.dataset.updated);
        }
      });
      numeric.addEventListener('change', () => {
        const minimum = Number(numeric.min);
        const maximum = Number(numeric.max);
        const step = Number(numeric.step);
        const raw = numeric.valueAsNumber;
        const bounded = Number.isFinite(raw) ? Math.min(maximum, Math.max(minimum, raw)) : values[field.dataset.field];
        const aligned = minimum + Math.round((bounded - minimum) / step) * step;
        sync(field, Math.min(maximum, Math.max(minimum, aligned)));
        announce(calculator.dataset.updated);
      });
      sync(field, values[field.dataset.field]);
    }
    form.addEventListener('submit', event => event.preventDefault());
    form.querySelector('[data-calculator-reset]').addEventListener('click', () => {
      for (const field of fields) sync(field, Number(field.querySelector('[data-range]').defaultValue));
      announce(calculator.dataset.resetMessage);
    });
    calculator.querySelector('[data-static-example]').hidden = true;
    calculator.classList.add('is-interactive');
    form.hidden = false;
  }
})();
