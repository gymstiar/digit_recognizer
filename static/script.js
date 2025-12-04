// Inisialisasi canvas
const canvas1 = document.getElementById('canvas1');
const canvas2 = document.getElementById('canvas2');
const ctx1 = canvas1.getContext('2d');
const ctx2 = canvas2.getContext('2d');
const clearBtn = document.getElementById('clear');
const predictBtn = document.getElementById('predict');
const digit1Display = document.getElementById('digit1');
const digit2Display = document.getElementById('digit2');
const combinedResult = document.getElementById('combinedResult');
const historyList = document.getElementById('historyList');

let currentCanvas = null;
let isDrawing = false;

// Setup canvas
function setupCanvas(ctx) {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas1.width, canvas1.height);
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
}

setupCanvas(ctx1);
setupCanvas(ctx2);

// Event listeners untuk canvas 1
canvas1.addEventListener('mousedown', (e) => {
    currentCanvas = canvas1;
    startDrawing(e, ctx1);
});
canvas1.addEventListener('mousemove', (e) => draw(e, ctx1));
canvas1.addEventListener('mouseup', () => stopDrawing());
canvas1.addEventListener('mouseout', () => stopDrawing());

// Event listeners untuk canvas 2
canvas2.addEventListener('mousedown', (e) => {
    currentCanvas = canvas2;
    startDrawing(e, ctx2);
});
canvas2.addEventListener('mousemove', (e) => draw(e, ctx2));
canvas2.addEventListener('mouseup', () => stopDrawing());
canvas2.addEventListener('mouseout', () => stopDrawing());

// Fungsi menggambar
function startDrawing(e, ctx) {
    isDrawing = true;
    draw(e, ctx);
}

function draw(e, ctx) {
    if (!isDrawing || currentCanvas.id !== ctx.canvas.id) return;
    
    const rect = currentCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

function stopDrawing() {
    if (isDrawing) {
        const ctx = currentCanvas === canvas1 ? ctx1 : ctx2;
        ctx.beginPath();
        isDrawing = false;
    }
}

// Clear canvas
function clearCanvas() {
    [ctx1, ctx2].forEach(ctx => {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        setupCanvas(ctx);
    });
    
    digit1Display.textContent = '-';
    digit2Display.textContent = '-';
    combinedResult.textContent = 'Draw two digits above';
}

clearBtn.addEventListener('click', clearCanvas);

// Prediksi digit
function predictDigit() {
    // Convert canvas ke image data
    const image1 = canvas1.toDataURL();
    const image2 = canvas2.toDataURL();
    
    // Kirim ke server untuk prediksi
    fetch('/predict', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `image1=${encodeURIComponent(image1)}&image2=${encodeURIComponent(image2)}`
    })
    .then(response => response.json())
    .then(data => {
        // Tampilkan hasil
        digit1Display.textContent = data.digit1;
        digit2Display.textContent = data.digit2;
        combinedResult.textContent = data.combined;
        
        // Tambahkan ke history
        addToHistory(data);
    })
    .catch(error => {
        console.error('Error:', error);
        combinedResult.textContent = 'Error recognizing digits';
        combinedResult.style.color = 'var(--danger)';
    });
}

predictBtn.addEventListener('click', predictDigit);

// Tambahkan ke history
function addToHistory(data) {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    const historyItem = document.createElement('li');
    historyItem.className = 'history-item';
    historyItem.innerHTML = `
        <span>${data.digit1} + ${data.digit2} = <strong>${data.combined}</strong></span>
        <span class="history-time">${timeString}</span>
    `;
    
    // Tambahkan di awal list
    if (historyList.firstChild) {
        historyList.insertBefore(historyItem, historyList.firstChild);
    } else {
        historyList.appendChild(historyItem);
    }
    
    // Batasi history
    if (historyList.children.length > 10) {
        historyList.removeChild(historyList.lastChild);
    }
}

// Responsive canvas size
function resizeCanvas() {
    const size = Math.min(200, window.innerWidth * 0.3);
    [canvas1, canvas2].forEach(canvas => {
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        setupCanvas(ctx);
    });
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();