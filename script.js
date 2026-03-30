const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// Compteurs animés 
const counters = document.querySelectorAll('.stat-number');
let started = false;

function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    let current = 0;
    const increment = target / 50; // 50 étapes
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.innerText = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target.toLocaleString();
        }
    };
    updateCounter();
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !started) {
            started = true;
            counters.forEach(counter => animateCounter(counter));
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('#hero');
if (heroSection) observer.observe(heroSection);

//formulaire coworking
const coworkingForm = document.getElementById('coworking-form');
const formMessage = document.querySelector('.form-message');
if (coworkingForm) {
    coworkingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const space = document.getElementById('space').value;
        const date = document.getElementById('date').value;

        if (!name || !email || !space || !date) {
            formMessage.textContent = 'Veuillez remplir tous les champs obligatoires.';
            formMessage.style.color = '#ef4444';
            return;
        }
        if (!email.includes('@') || !email.includes('.')) {
            formMessage.textContent = 'Adresse email invalide.';
            formMessage.style.color = '#ef4444';
            return;
        }

        // Simulation d'envoi
        formMessage.textContent = `Merci ${name}, votre réservation pour ${space} le ${date} a été envoyée. Nous vous contacterons.`;
        formMessage.style.color = '#10b981';
        coworkingForm.reset();
        setTimeout(() => {
            formMessage.textContent = '';
        }, 5000);
    });
}

// Quiz 
const quizForm = document.getElementById('quiz-form');
const quizResult = document.getElementById('quiz-result');

if (quizForm) {
    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const answers = {
            q1: document.querySelector('input[name="q1"]:checked')?.value,
            q2: document.querySelector('input[name="q2"]:checked')?.value,
            q3: document.querySelector('input[name="q3"]:checked')?.value,
            q4: document.querySelector('input[name="q4"]:checked')?.value,
            q5: document.querySelector('input[name="q5"]:checked')?.value
        };

        if (!answers.q1 || !answers.q2 || !answers.q3 || !answers.q4 || !answers.q5) {
            quizResult.innerHTML = '<p>Veuillez répondre à toutes les questions.</p>';
            return;
        }

        // Logique de recommandation simple
        let recommendation = '';
        if (answers.q1 === 'fintech' || answers.q4 === 'invest') {
            recommendation = 'Wemonii – La plateforme de crowdfunding idéale pour investir ou financer votre projet.';
        } else if (answers.q2 === 'mobile') {
            recommendation = 'Mobile Wallet – Gérez vos transactions en toute simplicité.';
        } else if (answers.q2 === 'fund') {
            recommendation = 'Badawa – Obtenez un micro-crédit adapté à vos besoins.';
        } else if (answers.q5 === 'internet') {
            recommendation = 'Cherryz – Solutions internet professionnelles pour votre entreprise.';
        } else {
            recommendation = 'Meriaz – Des outils d’investissement pour faire fructifier votre capital.';
        }

        quizResult.innerHTML = `
            <h3>Votre recommandation</h3>
            <p>${recommendation}</p>
            <p><a href="#appointment" class="btn btn-primary" style="margin-top: 1rem;">Prendre RDV</a></p>
        `;
    });
}



document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});
