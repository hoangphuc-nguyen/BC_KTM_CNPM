function login(event) {
    event.preventDefault();
    const password = document.getElementById('password').value;
    if (password === '123') {
        window.location.href = 'index.html';
    } else {
        alert('Mật khẩu không đúng!');
    }
}