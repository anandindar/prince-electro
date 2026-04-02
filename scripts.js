// Simple UI interactions: nav toggle and product details
document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');
  if(toggle && navList){
    toggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true' || false;
      this.setAttribute('aria-expanded', !expanded);
      navList.classList.toggle('show');
    });
  }

  // Product details buttons (simple alert) - can be replaced with modal
  document.querySelectorAll('button[data-product]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const name = btn.dataset.product;
      alert(name + "\n\nFor price and availability call: 96210 42237");
    });
  });
});
