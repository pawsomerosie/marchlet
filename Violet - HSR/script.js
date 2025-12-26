function showTab(tabName) {
    // Hide all content
    document.getElementById('stats-content').classList.add('hidden');
    document.getElementById('lightcone-content').classList.add('hidden');
    document.getElementById('eidolons-content').classList.add('hidden');
    document.getElementById('traces-content').classList.add('hidden');

    // Show selected content
    document.getElementById(tabName + '-content').classList.remove('hidden');

    // Update tab active states
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}