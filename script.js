
let iso = 1600;
let apt = 5.6;
let shut = 125;

// Available aperture settings
const apertures = [
    3.5, 4, 4.5, 5, 5.6,
    6.3, 7.1, 8, 9, 10,
    11, 13, 14, 16, 18, 20, 22
];

// Reference exposure
const target = iso / (apt ** 2 * shut);

// HTML elements
const isoInp = document.getElementById('isoInp');
const aptInp = document.getElementById('aptInp');

const isoOut = document.getElementById('isoOut');
const aptOut = document.getElementById('aptOut');
const shutOut = document.getElementById('shutOut');
const noiseOut = document.getElementById('noiseP');

const shut60 = document.getElementById('shut60');
const shut125 = document.getElementById('shut125');

// Keep ISO within slider limits
function limitISO(value) {
    const min = Number(isoInp.min);
    const max = Number(isoInp.max);
    const step = Number(isoInp.step);

    value = Math.max(min, Math.min(max, value));

    return Math.round(value / step) * step;
}

// Find closest available aperture
function closestApertureIndex(value) {
    return apertures.reduce((best, current, index) => {
        return Math.abs(current - value) <
            Math.abs(apertures[best] - value)
            ? index
            : best;
    }, 0);
}

// Update noise indicator
function updateNoise() {
    let noise;
    let colorClass;

    if (iso <= 800) {
        noise = "LOW";
        colorClass = "low";
    } else if (iso <= 1600) {
        noise = "MODERATE";
        colorClass = "moderate";
    } else if (iso <= 3200) {
        noise = "NOTICEABLE";
        colorClass = "noticeable";
    } else if (iso <= 6400) {
        noise = "HIGH";
        colorClass = "high";
    } else if (iso <= 12800) {
        noise = "VERY HIGH";
        colorClass = "very-high";
    } else {
        noise = "EXTREME";
        colorClass = "extreme";
    }

    noiseOut.textContent = noise;
    noiseOut.className = colorClass;
}

// Update all displayed values
function updateDisplay() {
    iso = limitISO(iso);

    isoInp.value = iso;
    aptInp.value = closestApertureIndex(apt);

    isoOut.textContent = Math.round(iso).toLocaleString();
    aptOut.textContent = `f/${apt}`;
    shutOut.textContent = `1/${shut}`;

    shut60.classList.toggle('active', shut === 60);
    shut125.classList.toggle('active', shut === 125);

    updateNoise();
}

// ISO changes: calculate aperture
isoInp.addEventListener('input', (event) => {
    iso = Number(event.target.value);

    const calculatedAperture = Math.sqrt(
        iso / (target * shut)
    );

    apt = apertures[closestApertureIndex(calculatedAperture)];

    updateDisplay();
});

// Aperture changes: calculate ISO
aptInp.addEventListener('input', (event) => {
    apt = apertures[Number(event.target.value)];

    iso = limitISO(target * (apt ** 2) * shut);

    updateDisplay();
});

// Shutter changes: calculate ISO
function setShutter(newShutter) {
    shut = newShutter;

    iso = limitISO(target * (apt ** 2) * shut);

    updateDisplay();
}

shut60.addEventListener('click', () => {
    setShutter(60);
});

shut125.addEventListener('click', () => {
    setShutter(125);
});

// Initial display
updateDisplay();
