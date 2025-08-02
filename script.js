function greeting() {
  document.getElementById('welcome').textContent = 'Welcome, Amina!';
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('show-email')) {
    const contactInfo = document.getElementById('contact-info');
    document.getElementById('show-email').addEventListener('click', () => {
      contactInfo.textContent = 'amina@example.com';
    });
    document.getElementById('show-phone').addEventListener('click', () => {
      contactInfo.textContent = '+93 700 000 000';
    });
    document.getElementById('hide-contact').addEventListener('click', () => {
      contactInfo.textContent = '';
    });

    document.getElementById('update-status-btn').addEventListener('click', () => {
      const status = document.getElementById('new-status').value || 'Active';
      document.getElementById('status-text').innerHTML = status;
    });
  }

  const courses = [
    { title: 'Mathematics', grade: 10, description: 'Algebra & geometry basics' },
    { title: 'Biology', grade: 11, description: 'Introduction to life sciences' }
  ];
  const listDiv = document.getElementById('course-list');
  
  function renderCourses(filterGrade) {
    listDiv.innerHTML = '';
    for (const c of courses) {
      if (!filterGrade || filterGrade === 'all' || c.grade == filterGrade) {
        const div = document.createElement('div');
        div.className = 'course-card';
        div.dataset.grade = c.grade;
        div.innerHTML = `<h3>${c.title}</h3><p>${c.description}</p><small>Grade ${c.grade}</small><br>`;
        const btn = document.createElement('button');
        btn.textContent = 'Show Course Details';
        btn.className = 'btn small';
        btn.addEventListener('click', () => {
          alert(`Course: ${c.title}\nGrade: ${c.grade}\nDescription: ${c.description}`);
        });
        div.appendChild(btn);
        listDiv.appendChild(div);
      }
    }
  }
  renderCourses();

  document.getElementById('add-course-btn').addEventListener('click', () => {
    const title = document.getElementById('new-course-title').value.trim();
    const grade = parseInt(document.getElementById('new-course-grade').value);
    if (title && (grade === 10 || grade === 11)) {
      courses.push({ title, grade, description: 'No description yet' });
      renderCourses();
    } else {
      alert('Please enter a valid course title and grade (10 or 11)');
    }
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => renderCourses(btn.dataset.grade));
  });

  if (document.getElementById('send-btn')) {
    document.getElementById('send-btn').addEventListener('click', () => {
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const msg = document.getElementById('contact-message').value.trim();
      if (!name || !email || !msg) {
        alert('All fields are required');
      } else {
        alert('Message sent! Thank you.');
        document.getElementById('contact-name').value = '';
        document.getElementById('contact-email').value = '';
        document.getElementById('contact-message').value = '';
      }
    });
  }
});
