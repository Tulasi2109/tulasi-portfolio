document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    /* ==========================================================================
       Theme Toggle Code
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check local storage or system preference
    const currentTheme = localStorage.getItem('theme') || 
                         (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    
    if (currentTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });

    /* ==========================================================================
       Mobile Navigation Drawer
       ========================================================================== */
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const mobileMenu = document.querySelector('.mobile-nav-menu');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');

    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        });
    });

    /* ==========================================================================
       Scroll Active Link Tracking (Intersection Observer)
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links .nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the middle portion of viewport
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    /* ==========================================================================
       Project Filter System
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from all buttons
            filterButtons.forEach(button => button.classList.remove('active'));
            // Add active state to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add slide-down animation classes
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                    // Small timeout to allow css display swap before opacity fades in
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    // Hide completely after fade out completes
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 250);
                }
            });
        });
    });

    /* ==========================================================================
       Interactive Dashboard System (The Analytics Preview)
       ========================================================================== */
    const dbControlButtons = document.querySelectorAll('.db-control-btn');
    const barChartContainer = document.getElementById('bar-chart-container');
    const chartTitle = document.getElementById('chart-title');
    
    // KPI Selectors
    const kpi1Label = document.getElementById('kpi-1-label');
    const kpi1Val = document.getElementById('kpi-1-val');
    const kpi1Sub = document.getElementById('kpi-1-sub');

    const kpi2Label = document.getElementById('kpi-2-label');
    const kpi2Val = document.getElementById('kpi-2-val');
    const kpi2Sub = document.getElementById('kpi-2-sub');

    const kpi3Label = document.getElementById('kpi-3-label');
    const kpi3Val = document.getElementById('kpi-3-val');
    const kpi3Sub = document.getElementById('kpi-3-sub');

    // Dashboard Mock Datasets
    const datasets = {
        misa: {
            title: 'GA4 User Engagement Optimization Profile',
            kpis: [
                { label: 'Total Users Analyzed', val: '5,000+', sub: 'Active GA4 sessions' },
                { label: 'Tracking Reliability', val: '100%', sub: 'Zero packet loss frameworks' },
                { label: 'User Retention Boost', val: '+24%', sub: 'Through dynamic GTM triggers' }
            ],
            chartData: [
                { label: 'Direct', val: 45, displayVal: '45%' },
                { label: 'Referral', val: 20, displayVal: '20%' },
                { label: 'Organic Search', val: 75, displayVal: '75%' },
                { label: 'Social Media', val: 35, displayVal: '35%' },
                { label: 'Email Campaigns', val: 15, displayVal: '15%' }
            ]
        },
        godrej: {
            title: 'Operations Procurement Cost & Standardizations',
            kpis: [
                { label: 'Vendor Pricing Records', val: '2,000+', sub: 'Audited procurement logs' },
                { label: 'Reporting Effort Saved', val: '30%', sub: 'Automation of manual pipelines' },
                { label: 'Cross-Unit Alignment', val: '100%', sub: 'Shared KPI definitions' }
            ],
            chartData: [
                { label: 'Budgeting', val: 80, displayVal: '80%' },
                { label: 'Procurement Cost', val: 92, displayVal: '92%' },
                { label: 'Variance Tracking', val: 75, displayVal: '75%' },
                { label: 'Data Cleaning', val: 68, displayVal: '68%' },
                { label: 'Reporting Speed', val: 85, displayVal: '85%' }
            ]
        },
        customer: {
            title: 'Predictive Modeling & RFM Clustering Metrics',
            kpis: [
                { label: 'Prediction Accuracy', val: '76.9%', sub: 'Customer retention algorithms' },
                { label: 'Dataset Records', val: '50,000+', sub: 'Supervised classification models' },
                { label: 'Actionable Segments', val: 'K-Means', sub: 'Optimized marketing cohorts' }
            ],
            chartData: [
                { label: 'RFM Clustering', val: 90, displayVal: '90%' },
                { label: 'Model Accuracy', val: 77, displayVal: '77%' },
                { label: 'SQL Aggregations', val: 85, displayVal: '85%' },
                { label: 'Scikit-Learn Fit', val: 88, displayVal: '88%' },
                { label: 'Tableau Visuals', val: 70, displayVal: '70%' }
            ]
        }
    };

    function renderDashboard(datasetKey) {
        const data = datasets[datasetKey];
        if (!data) return;

        // Update title
        chartTitle.textContent = data.title;

        // Update KPIs
        kpi1Label.textContent = data.kpis[0].label;
        kpi1Val.textContent = data.kpis[0].val;
        kpi1Sub.textContent = data.kpis[0].sub;

        kpi2Label.textContent = data.kpis[1].label;
        kpi2Val.textContent = data.kpis[1].val;
        kpi2Sub.textContent = data.kpis[1].sub;

        kpi3Label.textContent = data.kpis[2].label;
        kpi3Val.textContent = data.kpis[2].val;
        kpi3Sub.textContent = data.kpis[2].sub;

        // Clear previous chart bars
        barChartContainer.innerHTML = '';

        // Inject new chart bars
        data.chartData.forEach(item => {
            const barWrapper = document.createElement('div');
            barWrapper.className = 'chart-bar-wrapper';

            barWrapper.innerHTML = `
                <div class="chart-bar-outer">
                    <div class="chart-bar-fill" style="height: 0%">
                        <span class="chart-bar-val">${item.displayVal}</span>
                    </div>
                </div>
                <span class="chart-bar-label">${item.label}</span>
            `;

            barChartContainer.appendChild(barWrapper);

            // Animate bar height loading
            setTimeout(() => {
                const fillBar = barWrapper.querySelector('.chart-bar-fill');
                if (fillBar) {
                    fillBar.style.height = `${item.val}%`;
                }
            }, 100);
        });
    }

    // Attach click events to control buttons
    dbControlButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            dbControlButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const datasetKey = btn.getAttribute('data-dataset');
            renderDashboard(datasetKey);
        });
    });

    // Initial load: MISA dataset
    renderDashboard('misa');

    /* ==========================================================================
       Contact Form Submission Simulation
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');
    const successCloseBtn = document.getElementById('success-close-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic UI simulation of network call
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalHTML = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i data-lucide="loader" class="animate-spin"></i>';
            lucide.createIcons();

            setTimeout(() => {
                // Show success message overlay
                contactSuccess.classList.remove('hidden');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
                lucide.createIcons();
                
                // Clear fields
                contactForm.reset();
            }, 1200);
        });
    }

    if (successCloseBtn) {
        successCloseBtn.addEventListener('click', () => {
            contactSuccess.classList.add('hidden');
        });
    }
});
