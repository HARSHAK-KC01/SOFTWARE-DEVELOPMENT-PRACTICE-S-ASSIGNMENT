//Newsletter form submission
document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    var input = this.querySelector('input');
    var btn = this.querySelector('button');
    var msg = document.getElementById('newsletterMsg');

    if (!input.value.trim()) {
        msg.textContent = 'Please enter your email address.';
        msg.className = 'error';
        return;
    }

    btn.textContent = 'Subscribing...';
    btn.disabled = true;

    setTimeout(function() {
        msg.textContent = 'Thank you for subscribing!';
        msg.className = 'success';
        input.value = '';
        btn.textContent = 'Subscribe';
        btn.disabled = false;
        setTimeout(function() { msg.textContent = ''; msg.className = ''; }, 4000);
    }, 1000);
});
