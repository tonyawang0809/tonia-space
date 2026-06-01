// 留言板功能
function addMessage() {
  const name = document.getElementById('gb-name').value.trim();
  const msg = document.getElementById('gb-msg').value.trim();
  
  if (!name || !msg) {
    alert('名字和留言都要填哦～');
    return;
  }

  const list = document.getElementById('gb-list');
  const item = document.createElement('div');
  item.className = 'gb-msg-item';
  item.innerHTML = `
    <div class="gb-name">${name}</div>
    <div>${msg}</div>
  `;
  list.prepend(item);

  document.getElementById('gb-name').value = '';
  document.getElementById('gb-msg').value = '';
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 页面加载动画
window.addEventListener('load', () => {
  document.body.style.opacity = 0;
  document.body.style.transition = 'opacity 0.8s ease';
  setTimeout(() => {
    document.body.style.opacity = 1;
  }, 100);
});
