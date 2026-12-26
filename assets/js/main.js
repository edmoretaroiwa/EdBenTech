const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`EdBenTech enquiry: ${data.get('service')}`);
  const body = encodeURIComponent(
`Hello EdBenTech,

My name is ${data.get('name')}.
Email: ${data.get('email')}
Service: ${data.get('service')}

Project details:
${data.get('message')}

I look forward to hearing from you.`
  );
  // Replace this address with the company's preferred enquiries inbox.
  window.location.href = `mailto:hello@edbentech.com?subject=${subject}&body=${body}`;
});
