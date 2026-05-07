// Live preview update
document.querySelectorAll('#resume-form input, #resume-form textarea').forEach(input => {
    input.addEventListener('input', updatePreview);
});

function updatePreview() {
    document.getElementById('preview-name').textContent = document.getElementById('name').value || 'Your Name';
    document.getElementById('preview-email').textContent = document.getElementById('email').value || 'your@email.com';
    document.getElementById('preview-phone').textContent = document.getElementById('phone').value || '123-456-7890';
    document.getElementById('preview-skills').textContent = document.getElementById('skills').value || 'List your skills';
    document.getElementById('preview-experience').textContent = document.getElementById('experience').value || 'Your work experience';
    document.getElementById('preview-education').textContent = document.getElementById('education').value || 'Your education';
}