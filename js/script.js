document.addEventListener("DOMContentLoaded", function() {

    // --- PRELOADER ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        preloader.style.display = 'none';
    });

    // --- STICKY HEADER & ACTIVE NAV LINK ON SCROLL ---
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const headerScrolled = () => {
        header.classList.toggle('scrolled', window.scrollY > 80);
    };

    const onScroll = () => {
        headerScrolled();
        
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Adjusted offset
            let sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', onScroll);
    headerScrolled(); // Initial check

    // --- HAMBURGER MENU FOR MOBILE ---
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close mobile menu when a nav link is clicked
    document.querySelectorAll(".nav-menu a").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));

    // --- TYPEWRITER EFFECT ---
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement && typeof Typed !== 'undefined') {
        new Typed('#typewriter', {
            strings: ['Software Engineer', 'Web Developer', 'AI Enthusiast'],
            typeSpeed: 70,
            backSpeed: 50,
            backDelay: 2000,
            startDelay: 500,
            loop: true
        });
    }
    // --- THEME SWITCHER (DARK/LIGHT MODE) ---
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'light') {
            themeToggle.classList.replace('fa-moon', 'fa-sun');
        }
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeToggle.classList.replace('fa-moon', 'fa-sun');
        }
    });


    // --- SKILLS CHART ---
    const skillsSection = document.getElementById('skills');
    const skillsChartCanvas = document.getElementById('skillsChart');
    let skillsChart;

    const createSkillsChart = () => {
        if (skillsChartCanvas) {
            const ctx = skillsChartCanvas.getContext('2d');
            skillsChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['JavaScript', 'React', 'Node.js', 'Python', 'Java', 'HTML5/CSS3', 'SQL/NoSQL'],
                    datasets: [{
                        label: 'Proficiency',
                        data: [90, 85, 80, 88, 75, 95, 85], // Proficiency levels (out of 100)
                        backgroundColor: 'rgba(197, 164, 126, 0.6)', // var(--gold) with alpha
                        borderColor: 'rgba(197, 164, 126, 1)', // var(--gold)
                        borderWidth: 1
                    }]
                },
                options: {
                    indexAxis: 'y', // Creates a horizontal bar chart
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false // Hides the legend
                        },
                        tooltip: {
                            backgroundColor: '#1a1a1a', // var(--black)
                            titleFont: { family: "'Poppins', sans-serif", size: 14 },
                            bodyFont: { family: "'Poppins', sans-serif", size: 12 },
                            callbacks: {
                                label: function(context) {
                                    return ` Proficiency: ${context.raw}%`;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            },
                            ticks: {
                                color: '#f4f4f4' // var(--light-gray)
                            }
                        },
                        y: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                color: '#f4f4f4' // var(--light-gray)
                            }
                        }
                    }
                }
            });
        }
    };

    // --- ADDITIONAL CHARTS (DOUGHNUT & RADAR) ---
    const projectFocusCanvas = document.getElementById('projectFocusChart');
    const softSkillsCanvas = document.getElementById('softSkillsChart');
    let projectFocusChart, softSkillsChart;

    const createAdditionalCharts = () => {
        // Doughnut Chart for Project Focus
        if (projectFocusCanvas) {
            const pfc_ctx = projectFocusCanvas.getContext('2d');
            projectFocusChart = new Chart(pfc_ctx, {
                type: 'doughnut',
                data: {
                    labels: ['AI/ML Projects', 'Full-Stack Web Dev', 'UI/UX Design', 'Chrome Extensions'],
                    datasets: [{
                        data: [35, 40, 15, 10], // Percentages
                        backgroundColor: ['#c5a47e', '#8c735a', '#f4f4f4', '#888888'],
                        borderColor: '#1a1a1a',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#f4f4f4', font: { family: "'Poppins', sans-serif" } }
                        }
                    }
                }
            });
        }

        // Radar Chart for Soft Skills
        if (softSkillsCanvas) {
            const ssc_ctx = softSkillsCanvas.getContext('2d');
            softSkillsChart = new Chart(ssc_ctx, {
                type: 'radar',
                data: {
                    labels: ['Problem Solving', 'Teamwork', 'Creativity', 'Communication', 'Adaptability', 'Leadership'],
                    datasets: [{
                        label: 'My Profile',
                        data: [90, 85, 88, 80, 95, 75], // Scores out of 100
                        backgroundColor: 'rgba(197, 164, 126, 0.4)',
                        borderColor: 'rgba(197, 164, 126, 1)',
                        pointBackgroundColor: 'rgba(197, 164, 126, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(197, 164, 126, 1)'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        r: {
                            angleLines: { color: 'rgba(255, 255, 255, 0.2)' },
                            grid: { color: 'rgba(255, 255, 255, 0.2)' },
                            pointLabels: {
                                color: '#f4f4f4',
                                font: {
                                    family: "'Poppins', sans-serif",
                                    size: 12
                                }
                            },
                            ticks: {
                                backdropColor: 'transparent',
                                color: '#f4f4f4',
                                stepSize: 25
                            }
                        }
                    }
                }
            });
        }
    };

    // --- STATS COUNTER ANIMATION ---
    const statsSection = document.getElementById('stats');
    const statNumbers = document.querySelectorAll('.stat-number');

    const startCountUp = () => {
        statNumbers.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const increment = target / 100; // Speed of count

            const updateCount = () => {
                if (count < target) {
                    count += increment;
                    counter.innerText = Math.ceil(count);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // --- FADE-IN ANIMATION ON SCROLL ---
    const faders = document.querySelectorAll('.content-section');
    const appearOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('visible');
            // Create chart only when skills section is visible
            if (entry.target.id === 'skills' && !skillsChart) {
                createSkillsChart();
            }
            if (entry.target.id === 'workflow' && !projectFocusChart) {
                createAdditionalCharts();
            }
            if (entry.target.id === 'stats') {
                startCountUp();
            }
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- SCROLL-TO-TOP BUTTON ---
    const scrollTopBtn = document.querySelector('.scroll-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    // --- PARTICLES.JS BACKGROUND ---
    if (document.getElementById('particles-js')) {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#c5a47e" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": false },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": true, "distance": 150, "color": "#888888", "opacity": 0.4, "width": 1 },
                "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out" }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" } },
                "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 1 } }, "push": { "particles_nb": 4 } }
            },
            "retina_detect": true
        });
    }

    // --- CONTACT FORM VALIDATION & SUBMISSION (Placeholder) ---
    // Initialize EmailJS
    (function() {
        emailjs.init("AV_cU0IsYxkMB-oZH"); // Re-paste the Public Key from the 'Account' section of your EmailJS dashboard.
    })();

    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Re-verify and paste your Service ID and Template ID from the EmailJS dashboard.
        const serviceID = 'service_zgs500p';
        const templateID = 'template_czixm1n';

        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                alert('Message sent successfully!');
                contactForm.reset();
            }, (err) => {
                alert('Failed to send message. Error: ' + JSON.stringify(err));
            });
    });

    // --- TESTIMONIAL SLIDER ---
    const testimonialSlider = new Swiper('.testimonial-slider', {
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        autoplay: { delay: 5000, disableOnInteraction: false },
    });

    // --- PROJECT TITLE TYPEWRITER EFFECT ---
    const projectTitles = document.querySelectorAll('.project-title');

    const typeWriterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const titleElement = entry.target;
                const text = titleElement.innerHTML;
                titleElement.innerHTML = '';
                let i = 0;
                function typeWriter() {
                    if (i < text.length) {
                        titleElement.innerHTML += text.charAt(i);
                        i++;
                        setTimeout(typeWriter, 70); // Adjust typing speed here
                    }
                }
                typeWriter();
                observer.unobserve(titleElement);
            }
        });
    }, { threshold: 0.5 });

    projectTitles.forEach(title => {
        typeWriterObserver.observe(title);
    });
});