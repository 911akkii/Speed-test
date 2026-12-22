document.getElementById('startBtn').addEventListener('click', function() {
    this.classList.add('hidden');
    document.getElementById('results').classList.remove('hidden');
    
    // Simulate speed test logic
    setTimeout(() => {
        document.getElementById('downloadSpeed').innerText = (Math.random() * 100 + 50).toFixed(1);
        document.getElementById('uploadSpeed').innerText = (Math.random() * 50 + 10).toFixed(1);
        document.getElementById('ping').innerText = Math.floor(Math.random() * 20 + 5);
    }, 2000);
});
