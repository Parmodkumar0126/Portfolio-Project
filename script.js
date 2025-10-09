// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault(); // prevent default form submit

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if(!name || !email || !message){
        alert('Please fill all fields!');
        return;
    }

    // Open email client with pre-filled message
    const subject = encodeURIComponent('Portfolio message from ' + name);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;

    // Optional: clear form fields after clicking send
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
});
