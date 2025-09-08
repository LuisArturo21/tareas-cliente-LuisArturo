document.addEventListener('DOMContentLoaded', () => {
  fetch('data.json')
    .then(res => {
      if (!res.ok) throw new Error('No se pudo cargar data.json');
      return res.json();
    })
    .then(data => {
      populatePage(data);
      setupForm(data);
    })
    .catch(err => {
      console.error(err);
      document.getElementById('bio').textContent = 'No se pudo cargar la información.';
    });

  setupValidation();
});

function populatePage(data) {
  document.getElementById('name').textContent = data.name;
  document.getElementById('headline').textContent = data.headline;
  document.getElementById('bio').textContent = data.bio;
  if (data.avatar) document.getElementById('avatar').src = data.avatar;

  const skillsList = document.getElementById('skills-list');
  skillsList.innerHTML = '';
  (data.skills || []).forEach(s => {
    const li = document.createElement('li');
    li.textContent = s;
    skillsList.appendChild(li);
  });

  const projects = document.getElementById('projects-list');
  projects.innerHTML = '';
  (data.projects || []).forEach(p => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `<h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p><p><a href="${p.link}">Ver</a></p>`;
    projects.appendChild(card);
  });


    const languagesList = document.getElementById('languages-list');
  languagesList.innerHTML = '';
  data.languages.forEach(lang => {
    const li = document.createElement('li');
    li.textContent = `${lang.language} - ${lang.level}`;
    languagesList.appendChild(li);
  });

  const contactInfo = document.getElementById('contact-info');
  contactInfo.innerHTML = '';
  for (const key in data.contact_info) {
    const li = document.createElement('li');
    if (data.contact_info[key].startsWith('http')) {
      li.innerHTML = `<strong>${key}:</strong> <a href="${data.contact_info[key]}" target="_blank">${data.contact_info[key]}</a>`;
    } else {
      li.innerHTML = `<strong>${key}:</strong> ${data.contact_info[key]}`;
    }
    contactInfo.appendChild(li);
  }
}
  


function setupForm(data) {
  const form = document.getElementById('contact-form');
  const email = data.contact && data.contact.email ? data.contact.email.trim() : null;
  if (!email) {
    document.getElementById('form-feedback').textContent = 'No hay correo de destino configurado en data.json';
    form.querySelector('button[type="submit"]').disabled = true;
    return;
  }

  form.action = `https://formsubmit.co/${encodeURIComponent(email)}`;

  form.addEventListener('submit', (e) => {
    if (!form.checkValidity()) {
      return;
    }
    document.getElementById('form-feedback').textContent = 'Enviando...';
  });
}

function setupValidation(){
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  form.addEventListener('input', () => {
    feedback.textContent = '';
  });

  form.addEventListener('invalid', (e) => {
    e.preventDefault();
    const field = e.target;
    feedback.textContent = field.validationMessage;
  }, true);
}

function escapeHtml(unsafe) {
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
