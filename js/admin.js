/*
 * admin.js – Simple client‑side admin dashboard simulation.
 * Uses localStorage to persist data between reloads.
 * No backend – all data is simulated for demo purposes.
 */

(function () {
    'use strict';

    // Utility to get stored courses or default list
    function getCourses() {
        const stored = localStorage.getItem('courses');
        return stored ? JSON.parse(stored) : [
            { id: 1, title: 'Leadership Skills', file: 'courses/leadership-skills.html' },
            { id: 2, title: 'Teaching Skills', file: 'courses/teaching-skills.html' },
            { id: 3, title: 'English Language Skills', file: 'courses/english-language-skills.html' },
            { id: 4, title: 'Call‑Center Communication', file: 'courses/call-center-communication.html' },
            { id: 5, title: 'Confidence Building', file: 'courses/confidence-building.html' },
            { id: 6, title: 'Parents Counselling', file: 'courses/parents-counselling.html' },
            { id: 7, title: 'Students Counselling', file: 'courses/students-counselling.html' }
        ];
    }

    // Save courses back to storage
    function setCourses(courses) {
        localStorage.setItem('courses', JSON.stringify(courses));
    }

    // Populate dashboard counts
    function updateDashboard() {
        const courses = getCourses();
        const regCount = parseInt(localStorage.getItem('registrationsCount') || '0', 10);
        const activity = JSON.parse(localStorage.getItem('recentActivity') || '[]');

        document.getElementById('total-courses').textContent = courses.length;
        document.getElementById('total-registrations').textContent = regCount;
        const activityList = document.getElementById('recent-activity');
        activityList.innerHTML = activity.length
            ? activity.map(item => `<li>${item}</li>`).join('')
            : '<li>No activity yet.</li>';
    }

    // Simulate a registration event
    function simulateRegistration() {
        const regCount = parseInt(localStorage.getItem('registrationsCount') || '0', 10) + 1;
        localStorage.setItem('registrationsCount', regCount);
        const activity = JSON.parse(localStorage.getItem('recentActivity') || '[]');
        activity.unshift(`New registration (${regCount}) at ${new Date().toLocaleTimeString()}`);
        // keep only last 5 activities
        if (activity.length > 5) activity.pop();
        localStorage.setItem('recentActivity', JSON.stringify(activity));
        updateDashboard();
    }

    // Attach a test button for demo
    document.addEventListener('DOMContentLoaded', function () {
        const testBtn = document.createElement('button');
        testBtn.textContent = 'Simulate Registration';
        testBtn.className = 'btn-secondary';
        testBtn.style.marginTop = '1rem';
        testBtn.addEventListener('click', simulateRegistration);
        const container = document.querySelector('.container > h1');
        container.parentNode.insertBefore(testBtn, container.nextSibling);

        // Initial update
        updateDashboard();
    });
})();