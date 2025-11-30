const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

// 1. ARROW SETUP (Optional: Keep this if you ever want to use arrows again)
arrows.forEach((arrow, i) => {
  // Logic disabled for native scroll
});

// 2. SCROLL SETUP (Fixed)
arrows.forEach((arrow, i) => {
  const movieList = arrow.previousElementSibling; // The movie list is the sibling before the arrow

  arrow.addEventListener("click", () => {
    const ratio = Math.floor(window.innerWidth / 270);
    const maxScrollLeft = movieList.scrollWidth - movieList.clientWidth;

    // If we are close to the end, scroll back to start
    if (movieList.scrollLeft >= maxScrollLeft - 10) {
      movieList.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      movieList.scrollBy({ left: 300, behavior: 'smooth' });
    }
  });
});

// 3. DARK MODE TOGGLE
const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
  ".container,.movie-list-title,.navbar-container,.toggle,.profile-text-container,.logout-option"
);
const logo = document.getElementById("logo");

// Function to apply theme
const applyTheme = (theme) => {
  if (theme === 'light') {
    items.forEach((item) => item.classList.add("active"));
    ball.classList.add("active");
    if (logo) logo.src = "img/logo_white.png";
  } else {
    items.forEach((item) => item.classList.remove("active"));
    ball.classList.remove("active");
    if (logo) logo.src = "img/logo.png";
  }
};

// Check localStorage on load
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  applyTheme(savedTheme);
}

ball.addEventListener("click", () => {
  items.forEach((item) => {
    item.classList.toggle("active");
  });

  // Handle dynamic elements
  const logoutBtn = document.querySelector('.logout-option');
  if (logoutBtn) {
    logoutBtn.classList.toggle("active");
  }

  ball.classList.toggle("active");

  const isLightMode = ball.classList.contains("active");

  if (isLightMode) {
    if (logo) logo.src = "img/logo_white.png";
    localStorage.setItem('theme', 'light');
  } else {
    if (logo) logo.src = "img/logo.png";
    localStorage.setItem('theme', 'dark');
  }
});

// 4. LOGIN SYSTEM
const profileContainer = document.querySelector(".profile-container");
const loginBtn = document.querySelector(".login-btn");
const profileTextContainer = document.querySelector(".profile-text-container");
const profilePicture = document.querySelector(".profile-picture");

// Check login status on load
const checkLoginStatus = () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (isLoggedIn) {
    if (profileTextContainer) profileTextContainer.style.display = "flex";
    if (profilePicture) profilePicture.style.display = "block";
    if (loginBtn) loginBtn.style.display = "none";

    // Add logout option if not exists
    if (profileTextContainer && !document.querySelector('.logout-option')) {
      const logoutOption = document.createElement('div');
      logoutOption.className = 'logout-option';
      logoutOption.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
      logoutOption.onclick = handleLogout;

      // Check if light mode is active and add class
      if (document.body.classList.contains('active') || document.querySelector('.container').classList.contains('active')) {
        logoutOption.classList.add('active');
      }

      profileTextContainer.appendChild(logoutOption);
    }
  } else {
    if (profileTextContainer) profileTextContainer.style.display = "none";
    if (profilePicture) profilePicture.style.display = "none";
    if (loginBtn) loginBtn.style.display = "block";
  }
};

const handleLogin = async (e) => {
  e.preventDefault();
  const email = document.querySelector('input[type="email"]').value;
  const password = document.querySelector('input[type="password"]').value;

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', data.user.email);
      window.location.href = 'index.html';
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('An error occurred. Please try again.');
  }
};

const handleSignup = async (e) => {
  e.preventDefault();
  const email = document.querySelector('input[type="email"]').value;
  const password = document.querySelector('input[type="password"]').value;

  try {
    const response = await fetch('/api/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      alert('Signup successful! Please login.');
      window.location.href = 'login.html';
    } else {
      alert(data.message || 'Signup failed');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('An error occurred. Please try again.');
  }
};

const handleLogout = () => {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userEmail');
  window.location.href = 'index.html';
};

// Initialize
checkLoginStatus();

// 5. ACCESS CONTROL
const watchButtons = document.querySelectorAll('.watch-btn');
watchButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      e.preventDefault();
      window.location.href = 'login.html';
    }
  });
});