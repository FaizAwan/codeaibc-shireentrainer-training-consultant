/* Admin dashboard script – handles contacts and statistics using localStorage */
document.addEventListener('DOMContentLoaded', function () {
    /* ---------- Contact List ---------- */
    var contactsEl = document.getElementById('contacts-list');
    var deleteAllBtn = document.getElementById('delete-all');

    function loadContacts() {
        var stored = JSON.parse(localStorage.getItem('contacts') || '[]');
        contactsEl.innerHTML = '';
        if (stored.length === 0) {
            var li = document.createElement('li');
            li.textContent = 'No contacts submitted yet.';
            contactsEl.appendChild(li);
            return;
        }
        stored.forEach(function (c, i) {
            var li = document.createElement('li');
            li.innerHTML = '<strong>' + c.name + '</strong> (' + c.email + ') – ' + c.phone + '<br>' + c.message +
                ' <button data-index="' + i + '" class="btn-delete">Delete</button>';
            contactsEl.appendChild(li);
        });
    }

    function deleteContact(index) {
        var stored = JSON.parse(localStorage.getItem('contacts') || '[]');
        stored.splice(index, 1);
        localStorage.setItem('contacts', JSON.stringify(stored));
        loadContacts();
    }

    function deleteAllContacts() {
        if (!confirm('Are you sure you want to delete all contacts?')) return;
        localStorage.removeItem('contacts');
        loadContacts();
    }

    if (contactsEl) {
        contactsEl.addEventListener('click', function (e) {
            if (e.target && e.target.classList.contains('btn-delete')) {
                var idx = parseInt(e.target.getAttribute('data-index'), 10);
                deleteContact(idx);
            }
        });
    }

    if (deleteAllBtn) {
        deleteAllBtn.addEventListener('click', deleteAllContacts);
    }

    /* ---------- Statistics ---------- */
    function updateStats() {
        var courses = document.querySelectorAll('.course-item').length;
        var registrations = JSON.parse(localStorage.getItem('registrations') || '[]').length;
        var totalCoursesEl = document.getElementById('total-courses');
        var totalRegistrationsEl = document.getElementById('total-registrations');
        if (totalCoursesEl) {
            totalCoursesEl.textContent = courses;
        }
        if (totalRegistrationsEl) {
            totalRegistrationsEl.textContent = registrations;
        }
    }

    /* ---------- Recent Activity ---------- */
    function loadActivity() {
        var activityEl = document.getElementById('recent-activity');
        var activities = JSON.parse(localStorage.getItem('activity') || '[]');
        if (!activityEl) return;
        activityEl.innerHTML = '';
        if (activities.length === 0) {
            var li = document.createElement('li');
            li.textContent = 'No activity yet.';
            activityEl.appendChild(li);
            return;
        }
        activities.slice(-5).reverse().forEach(function (a) {
            var li = document.createElement('li');
            li.textContent = a;
            activityEl.appendChild(li);
        });
    }

    /* ---------- Initial Load ---------- */
    loadContacts();
    updateStats();
    loadActivity();
});