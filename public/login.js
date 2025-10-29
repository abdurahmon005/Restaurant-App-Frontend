document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
  
    form.addEventListener('submit', function(e) {
      e.preventDefault(); // sahifa qayta yuklanishini to‘xtatish
  
      const uname = form.username.value;
      const pwd   = form.password.value;
  
      // Demo ma’lumotlari: nomi “admin”, parol “1234”
      if (uname === 'admin' && pwd === '1234') {
        window.location.href = 'admin.html';
      } else {
        alert('Foydalanuvchi nomi yoki parol noto‘g‘ri');
      }
    });
  });
  