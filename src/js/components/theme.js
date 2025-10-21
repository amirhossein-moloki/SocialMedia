const body = document.body;

const toggleTheme = () => {
  body.classList.toggle('dark');
  // Save the user's preference to localStorage
  if (body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.removeItem('theme');
  }
};

const applySavedTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark');
  }
};

export { toggleTheme, applySavedTheme };
