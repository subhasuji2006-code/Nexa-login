const cursor = document.querySelector('.cursor');
const trail = document.querySelector('.cursor-trail');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';

  setTimeout(() => {
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
  }, 40);
});

const hoverItems = document.querySelectorAll('input, button, .social');

hoverItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    trail.style.transform = 'translate(-50%, -50%) scale(1.5)';
  });

  item.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    trail.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});