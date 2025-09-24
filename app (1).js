// TLGT MCC 7.0 - ULTIMATE ENHANCED MASTERWORK EDITION
// 100X MORE ADVANCED JAVASCRIPT APPLICATION LOGIC - FIXED VERSION

class TLGTApp {
    constructor() {
        this.isAuthenticated = false;
        this.currentUser = null;
        this.currentModule = 'executive';
        this.particleSystem = null;
        this.charts = new Map();
        this.realTimeInterval = null;
        this.animationFrameId = null;
        
        // Enhanced data structures
        this.weatherData = this.initializeWeatherData();
        this.credentials = this.initializeCredentials();
        this.stealthTriggers = this.initializeStealthTriggers();
        this.applicationData = this.initializeApplicationData();
        this.commandHistory = [];
        this.notifications = [];
        
        // Advanced state management
        this.state = {
            sidebarCollapsed: false,
            activeFilters: new Set(['all']),
            mapView: 'performance',
            selectedNode: null,
            biometricProgress: 0,
            authStep: 1
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeParticleSystem();
        this.initializeWeatherApp();
        this.setupAdvancedFeatures();
        this.startPerformanceMonitoring();
    }

    // PARTICLE BACKGROUND SYSTEM
    initializeParticleSystem() {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        this.particleSystem = {
            canvas,
            ctx,
            particles: [],
            mouse: { x: 0, y: 0 },
            animationId: null
        };
        
        this.resizeParticleCanvas();
        this.createParticles();
        this.startParticleAnimation();
        
        window.addEventListener('resize', () => this.resizeParticleCanvas());
        window.addEventListener('mousemove', (e) => this.updateMousePosition(e));
    }

    resizeParticleCanvas() {
        const { canvas } = this.particleSystem;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    createParticles() {
        const { canvas, particles } = this.particleSystem;
        const particleCount = Math.min(100, Math.floor((canvas.width * canvas.height) / 15000));
        
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                alpha: Math.random() * 0.5 + 0.2,
                pulse: Math.random() * Math.PI * 2
            });
        }
    }

    updateMousePosition(e) {
        this.particleSystem.mouse.x = e.clientX;
        this.particleSystem.mouse.y = e.clientY;
    }

    startParticleAnimation() {
        const animate = () => {
            this.updateParticles();
            this.renderParticles();
            this.particleSystem.animationId = requestAnimationFrame(animate);
        };
        animate();
    }

    updateParticles() {
        const { particles, canvas, mouse } = this.particleSystem;
        
        particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;
            
            // Mouse interaction
            const dx = mouse.x - particle.x;
            const dy = mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                const force = (100 - distance) / 100;
                particle.vx += (dx / distance) * force * 0.01;
                particle.vy += (dy / distance) * force * 0.01;
            }
            
            // Apply damping
            particle.vx *= 0.99;
            particle.vy *= 0.99;
            
            // Update pulse
            particle.pulse += 0.02;
        });
    }

    renderParticles() {
        const { ctx, canvas, particles } = this.particleSystem;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw connections
        ctx.strokeStyle = 'rgba(34, 145, 221, 0.1)';
        ctx.lineWidth = 0.5;
        
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    const alpha = 1 - (distance / 100);
                    ctx.globalAlpha = alpha * 0.2;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        // Draw particles
        particles.forEach(particle => {
            const pulseAlpha = Math.sin(particle.pulse) * 0.3 + 0.7;
            ctx.globalAlpha = particle.alpha * pulseAlpha;
            ctx.fillStyle = '#2291DD';
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fill();
        });
        
        ctx.globalAlpha = 1;
    }

    // DATA INITIALIZATION
    initializeWeatherData() {
        return {
            cities: [
                {name: 'New York', temp: 22, condition: 'Partly Cloudy', humidity: 65, wind: 12, pressure: 1013.2, visibility: 10, coords: {lat: 40.7128, lng: -74.0060}},
                {name: 'London', temp: 15, condition: 'Rainy', humidity: 80, wind: 8, pressure: 1009.8, visibility: 6, coords: {lat: 51.5074, lng: -0.1278}},
                {name: 'Tokyo', temp: 28, condition: 'Sunny', humidity: 45, wind: 5, pressure: 1015.3, visibility: 15, coords: {lat: 35.6762, lng: 139.6503}},
                {name: 'Sydney', temp: 25, condition: 'Clear', humidity: 55, wind: 10, pressure: 1012.1, visibility: 12, coords: {lat: -33.8688, lng: 151.2093}},
                {name: 'Dubai', temp: 35, condition: 'Hot', humidity: 30, wind: 15, pressure: 1011.5, visibility: 20, coords: {lat: 25.2048, lng: 55.2708}},
                {name: 'Paris', temp: 18, condition: 'Overcast', humidity: 70, wind: 7, pressure: 1010.2, visibility: 8, coords: {lat: 48.8566, lng: 2.3522}},
                {name: 'Singapore', temp: 32, condition: 'Humid', humidity: 85, wind: 3, pressure: 1008.7, visibility: 10, coords: {lat: 1.3521, lng: 103.8198}},
                {name: 'Moscow', temp: 5, condition: 'Snow', humidity: 75, wind: 20, pressure: 1016.8, visibility: 3, coords: {lat: 55.7558, lng: 37.6176}}
            ],
            currentCity: 'New York',
            radarData: {
                active: true,
                intensity: 'moderate',
                movement: 'northeast',
                speed: '25 km/h',
                cells: [
                    {x: 30, y: 20, intensity: 'light', movement: {dx: 1, dy: 0.5}},
                    {x: 60, y: 45, intensity: 'moderate', movement: {dx: 0.8, dy: 1.2}},
                    {x: 40, y: 70, intensity: 'heavy', movement: {dx: 1.5, dy: 0.3}}
                ]
            }
        };
    }

    initializeCredentials() {
        return [
            {username: 'admin', password: 'tlgt2024', role: 'administrator', name: 'System Administrator', permissions: ['all'], requiresBiometric: true},
            {username: 'operator', password: 'mcc7admin', role: 'operator', name: 'Operations Manager', permissions: ['monitor', 'execute'], requiresBiometric: false},
            {username: 'quantum', password: 'demo123', role: 'specialist', name: 'Quantum Engineer', permissions: ['quantum', 'monitor'], requiresBiometric: false},
            {username: 'security', password: 'secure456', role: 'security', name: 'Security Specialist', permissions: ['compliance', 'security'], requiresBiometric: true},
            {username: 'executive', password: 'exec789', role: 'executive', name: 'C-Level Executive', permissions: ['executive', 'reports'], requiresBiometric: false},
            {username: 'demo', password: 'demo', role: 'viewer', name: 'Guest User', permissions: ['read'], requiresBiometric: false}
        ];
    }

    initializeStealthTriggers() {
        return [
            'TLGT Operations',
            'activate master mode', 
            'system override',
            'meteor admin',
            'tlgt secure',
            'admin portal',
            'command center',
            'quantum access',
            'executive override',
            'neural link'
        ];
    }

    initializeApplicationData() {
        return {
            executiveMetrics: {
                kpis: [
                    {label: 'Agents Online', value: 33200, trend: 12, sparkline: [28200, 29100, 30500, 31800, 33200], target: 35000, unit: ''},
                    {label: 'Ops / Sec', value: 7945, trend: 8, sparkline: [7100, 7300, 7600, 7800, 7945], target: 8500, unit: ''},
                    {label: 'Content / Day', value: 4820, trend: 15, sparkline: [4100, 4200, 4400, 4600, 4820], target: 5000, unit: ''},
                    {label: 'Revenue', value: 4.61, trend: 23, sparkline: [3.8, 4.1, 4.3, 4.5, 4.61], target: 5.0, unit: 'M'}
                ],
                capacityRings: [
                    {label: 'Tokens/Sec', value: 825, max: 1000, color: '#2291DD', trend: [780, 800, 810, 825]},
                    {label: 'CPU/VRAM', value: 55, max: 100, color: '#8628CF', trend: [52, 53, 54, 55]},
                    {label: 'Queue Depth', value: 23.7, max: 100, color: '#22C55E', trend: [25.1, 24.5, 24.0, 23.7]}
                ],
                incidents: [
                    {id: 'INC-001', type: 'Incident', priority: 'critical', title: 'Database Connection Timeout', description: 'Primary database cluster experiencing connection timeouts', assignee: 'ops-team-1', eta: '15 min', created: '2 min ago', slaRemaining: 13, progress: 0},
                    {id: 'RUN-002', type: 'Runbook', priority: 'medium', title: 'Scheduled Maintenance Deployment', description: 'Kubernetes cluster rolling update in progress', assignee: 'ops-team-2', eta: '45 min', created: '25 min ago', slaRemaining: 42, progress: 67},
                    {id: 'ALT-003', type: 'Alert', priority: 'low', title: 'API Rate Limit Exceeded', description: 'Third-party API approaching rate limits', assignee: null, eta: '5 min', created: '1 hr ago', slaRemaining: null, progress: 0}
                ],
                globalMap: {
                    nodes: [
                        {id: 'ny', name: 'New York', lat: 45, lng: -100, status: 'optimal', load: 65, latency: '12ms', connections: 15847, throughput: '2.3 GB/s'},
                        {id: 'london', name: 'London', lat: 50, lng: 10, status: 'optimal', load: 72, latency: '18ms', connections: 12934, throughput: '1.8 GB/s'},
                        {id: 'singapore', name: 'Singapore', lat: 35, lng: 120, status: 'warning', load: 85, latency: '45ms', connections: 18293, throughput: '3.1 GB/s'},
                        {id: 'sydney', name: 'Sydney', lat: -15, lng: -60, status: 'optimal', load: 45, latency: '35ms', connections: 8746, throughput: '1.2 GB/s'}
                    ]
                }
            }
        };
    }

    // EVENT LISTENERS SETUP
    setupEventListeners() {
        // Weather search with stealth detection - FIXED
        const weatherSearch = document.getElementById('weather-search');
        if (weatherSearch) {
            weatherSearch.addEventListener('input', (e) => this.handleSearchInput(e));
            weatherSearch.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.handleSearchSubmit(e);
                }
            });
            
            // Also check on blur and paste events
            weatherSearch.addEventListener('blur', (e) => this.handleSearchInput(e));
            weatherSearch.addEventListener('paste', (e) => {
                setTimeout(() => this.handleSearchInput(e), 10);
            });
        }

        // Authentication form
        const authForm = document.getElementById('auth-form');
        if (authForm) {
            authForm.addEventListener('submit', (e) => this.handleAuthentication(e));
        }

        // Quick access demo buttons
        document.querySelectorAll('[data-demo]').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleQuickAccess(e));
        });

        // Password toggle
        const passwordToggle = document.getElementById('password-toggle');
        if (passwordToggle) {
            passwordToggle.addEventListener('click', () => this.togglePasswordVisibility());
        }

        // Module navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => this.handleModuleNavigation(e));
        });

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Global command input
        const commandInput = document.getElementById('command-input');
        if (commandInput) {
            commandInput.addEventListener('input', (e) => this.handleCommandInput(e));
            commandInput.addEventListener('keypress', (e) => this.handleCommandKeypress(e));
        }

        // Notification center
        const notificationBtn = document.getElementById('notification-btn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => this.toggleNotifications());
        }

        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebar-toggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => this.toggleSidebar());
        }

        // Global map interactions
        this.setupMapInteractions();

        // Incident management
        this.setupIncidentManagement();

        // Radar controls
        this.setupRadarControls();

        // Filter controls
        this.setupFilterControls();

        // Keyboard shortcuts
        this.setupKeyboardShortcuts();
        
        // Close modal when clicking outside
        document.addEventListener('click', (e) => {
            const modal = document.getElementById('auth-modal');
            if (modal && !modal.classList.contains('hidden') && e.target === modal) {
                this.hideAuthModal();
            }
        });
    }

    setupAdvancedFeatures() {
        // Initialize charts
        this.initializeCharts();
        
        // Setup drag and drop
        this.setupDragAndDrop();
        
        // Initialize advanced animations
        this.setupAdvancedAnimations();
        
        // Setup real-time updates
        this.setupRealTimeUpdates();
    }

    // WEATHER APP FUNCTIONALITY
    initializeWeatherApp() {
        this.generateForecast();
        this.updateWeatherDisplay();
        this.initializeRadar();
        this.setupWeatherAnimations();
    }

    generateForecast() {
        const forecastGrid = document.getElementById('forecast-grid');
        if (!forecastGrid) return;

        const days = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'];
        const forecast = [
            {high: 24, low: 18, condition: '☀️', precipitation: 10},
            {high: 26, low: 19, condition: '🌤️', precipitation: 0},
            {high: 23, low: 17, condition: '⛅', precipitation: 30},
            {high: 21, low: 15, condition: '🌧️', precipitation: 70},
            {high: 19, low: 13, condition: '🌦️', precipitation: 45},
            {high: 22, low: 16, condition: '☀️', precipitation: 5},
            {high: 25, low: 18, condition: '🌤️', precipitation: 15}
        ];

        forecastGrid.innerHTML = days.map((day, index) => `
            <div class="forecast-item" data-day="${index}">
                <div class="forecast-day">${day}</div>
                <div class="forecast-icon">${forecast[index].condition}</div>
                <div class="forecast-temp">${forecast[index].high}°</div>
                <div class="forecast-precip">${forecast[index].precipitation}%</div>
            </div>
        `).join('');

        // Add hover effects
        document.querySelectorAll('.forecast-item').forEach(item => {
            item.addEventListener('mouseenter', (e) => this.showForecastDetails(e));
            item.addEventListener('mouseleave', () => this.hideForecastDetails());
        });
    }

    initializeRadar() {
        const radarMap = document.getElementById('radar-map');
        if (!radarMap) return;

        // Start radar animation
        this.animateRadarSweep();
        this.animatePrecipitationCells();
    }

    animateRadarSweep() {
        // Radar sweep animation is handled by CSS
        // Add additional dynamic behavior here
        setInterval(() => {
            this.updatePrecipitationCells();
        }, 3000);
    }

    animatePrecipitationCells() {
        const cells = document.querySelectorAll('.precip-cell');
        cells.forEach((cell, index) => {
            const delay = index * 500;
            setTimeout(() => {
                cell.style.animationDelay = `${delay}ms`;
            }, delay);
        });
    }

    updatePrecipitationCells() {
        const overlay = document.getElementById('precipitation-overlay');
        if (!overlay) return;

        this.weatherData.radarData.cells.forEach((cell, index) => {
            // Update cell positions based on movement
            cell.x += cell.movement.dx;
            cell.y += cell.movement.dy;

            // Wrap around edges
            if (cell.x > 100) cell.x = 0;
            if (cell.y > 100) cell.y = 0;

            const cellElement = overlay.children[index];
            if (cellElement) {
                cellElement.style.left = `${cell.x}%`;
                cellElement.style.top = `${cell.y}%`;
            }
        });
    }

    setupRadarControls() {
        document.querySelectorAll('.radar-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.radar-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.switchRadarMode(e.target.dataset.mode);
            });
        });

        document.querySelectorAll('.timeline-marker').forEach(marker => {
            marker.addEventListener('click', (e) => {
                document.querySelectorAll('.timeline-marker').forEach(m => m.classList.remove('active'));
                e.target.classList.add('active');
                this.switchRadarTime(e.target.dataset.time);
            });
        });
    }

    switchRadarMode(mode) {
        // Switch radar visualization mode
        console.log(`Switching radar to ${mode} mode`);
    }

    switchRadarTime(time) {
        // Switch radar time
        console.log(`Switching radar time to ${time}`);
    }

    setupWeatherAnimations() {
        // Add entrance animations for weather panels
        const panels = document.querySelectorAll('.weather-panel');
        panels.forEach((panel, index) => {
            panel.style.opacity = '0';
            panel.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                panel.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                panel.style.opacity = '1';
                panel.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }

    updateWeatherDisplay() {
        const currentCity = this.weatherData.cities.find(city => 
            city.name === this.weatherData.currentCity
        );
        
        if (!currentCity) return;

        // Update all weather elements with smooth transitions
        this.updateElementWithAnimation('current-city', currentCity.name);
        this.updateElementWithAnimation('current-temperature', `${currentCity.temp}°C`);
        this.updateElementWithAnimation('current-description', currentCity.condition);
        this.updateElementWithAnimation('humidity', currentCity.humidity);
        this.updateElementWithAnimation('wind', currentCity.wind);
        this.updateElementWithAnimation('pressure', Math.round(currentCity.pressure));
        this.updateElementWithAnimation('visibility', currentCity.visibility);

        // Update date
        const dateElement = document.getElementById('current-date');
        if (dateElement) {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            dateElement.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    updateElementWithAnimation(id, value) {
        const element = document.getElementById(id);
        if (!element) return;

        element.style.transition = 'all 0.3s ease';
        element.style.opacity = '0.5';
        
        setTimeout(() => {
            element.textContent = value;
            element.style.opacity = '1';
        }, 150);
    }

    // FIXED STEALTH DETECTION SYSTEM
    handleSearchInput(e) {
        const searchTerm = e.target.value.trim();
        
        console.log('Search input:', searchTerm); // Debug log
        
        // Check for stealth triggers with immediate response
        if (this.detectStealthTrigger(searchTerm)) {
            console.log('Stealth trigger detected!'); // Debug log
            this.triggerStealthAnimation(e.target);
            
            // Clear the search field and show modal
            setTimeout(() => {
                e.target.value = '';
                this.showAuthModal();
            }, 500);
            return;
        }

        // Show enhanced city suggestions for normal searches
        if (searchTerm.length > 1) {
            this.showAdvancedCitySuggestions(searchTerm);
        } else {
            this.hideCitySuggestions();
        }
    }

    handleSearchSubmit(e) {
        const searchTerm = e.target.value.trim();
        
        console.log('Search submit:', searchTerm); // Debug log
        
        // Check for stealth triggers first
        if (this.detectStealthTrigger(searchTerm)) {
            console.log('Stealth trigger on submit!'); // Debug log
            this.triggerStealthAnimation(e.target);
            e.target.value = '';
            setTimeout(() => {
                this.showAuthModal();
            }, 500);
            return;
        }

        // Handle normal city search
        const city = this.weatherData.cities.find(c => 
            c.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        if (city) {
            this.weatherData.currentCity = city.name;
            this.updateWeatherDisplay();
            e.target.value = '';
            this.hideCitySuggestions();
        }
    }

    detectStealthTrigger(input) {
        if (!input || typeof input !== 'string') return false;
        
        const inputLower = input.toLowerCase().trim();
        
        console.log('Checking stealth trigger for:', inputLower); // Debug log
        
        // Check each trigger with multiple matching methods
        for (const trigger of this.stealthTriggers) {
            const triggerLower = trigger.toLowerCase();
            
            console.log('Comparing with trigger:', triggerLower); // Debug log
            
            // Exact match
            if (inputLower === triggerLower) {
                console.log('Exact match found!'); // Debug log
                return true;
            }
            
            // Partial match (contains)
            if (inputLower.includes(triggerLower) || triggerLower.includes(inputLower)) {
                console.log('Partial match found!'); // Debug log
                return true;
            }
            
            // Similarity matching for typos
            const similarity = this.calculateSimilarity(inputLower, triggerLower);
            if (similarity >= 0.7) {
                console.log('Similarity match found:', similarity); // Debug log
                return true;
            }
        }
        
        return false;
    }

    calculateSimilarity(str1, str2) {
        const longer = str1.length > str2.length ? str1 : str2;
        const shorter = str1.length > str2.length ? str2 : str1;
        
        if (longer.length === 0) return 1.0;
        
        const distance = this.levenshteinDistance(longer, shorter);
        return (longer.length - distance) / longer.length;
    }

    levenshteinDistance(str1, str2) {
        const matrix = [];
        
        for (let i = 0; i <= str2.length; i++) {
            matrix[i] = [i];
        }
        
        for (let j = 0; j <= str1.length; j++) {
            matrix[0][j] = j;
        }
        
        for (let i = 1; i <= str2.length; i++) {
            for (let j = 1; j <= str1.length; j++) {
                if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
                }
            }
        }
        
        return matrix[str2.length][str1.length];
    }

    triggerStealthAnimation(element) {
        console.log('Triggering stealth animation'); // Debug log
        
        element.style.transition = 'all 0.3s ease';
        element.style.background = 'linear-gradient(45deg, #2291DD, #8628CF)';
        element.style.color = 'white';
        element.style.boxShadow = '0 0 20px rgba(34, 145, 221, 0.8)';
        element.style.transform = 'scale(1.02)';
        
        setTimeout(() => {
            element.style.background = '';
            element.style.color = '';
            element.style.boxShadow = '';
            element.style.transform = '';
        }, 500);
    }

    // FIXED MODAL SYSTEM
    showAuthModal() {
        console.log('Showing auth modal'); // Debug log
        
        const modal = document.getElementById('auth-modal');
        const weatherApp = document.getElementById('weather-app');
        
        if (modal) {
            modal.classList.remove('hidden');
            
            // Force reflow then animate
            setTimeout(() => {
                modal.style.opacity = '1';
            }, 10);
        }
    }

    hideAuthModal() {
        const modal = document.getElementById('auth-modal');
        if (modal) {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        }
    }

    showAdvancedCitySuggestions(searchTerm) {
        const suggestions = document.getElementById('search-suggestions');
        if (!suggestions) return;

        const matchingCities = this.weatherData.cities
            .filter(city => city.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .map(city => ({
                ...city,
                relevance: this.calculateCityRelevance(city, searchTerm)
            }))
            .sort((a, b) => b.relevance - a.relevance);

        if (matchingCities.length > 0) {
            suggestions.innerHTML = matchingCities.map(city => `
                <div class="suggestion-item advanced" data-city="${city.name}">
                    <div class="suggestion-main">
                        <span class="city-name">${city.name}</span>
                        <span class="city-temp">${city.temp}°C</span>
                    </div>
                    <div class="suggestion-details">
                        <span class="city-condition">${city.condition}</span>
                        <span class="city-coords">${city.coords.lat.toFixed(2)}°, ${city.coords.lng.toFixed(2)}°</span>
                    </div>
                </div>
            `).join('');
            
            suggestions.classList.remove('hidden');
            
            // Enhanced suggestion interactions
            suggestions.querySelectorAll('.suggestion-item').forEach(item => {
                item.addEventListener('click', (e) => this.selectCity(e));
                item.addEventListener('mouseenter', (e) => this.highlightSuggestion(e));
            });
        }
    }

    calculateCityRelevance(city, searchTerm) {
        const nameMatch = city.name.toLowerCase().includes(searchTerm.toLowerCase()) ? 1 : 0;
        const startMatch = city.name.toLowerCase().startsWith(searchTerm.toLowerCase()) ? 0.5 : 0;
        return nameMatch + startMatch;
    }

    selectCity(e) {
        const cityName = e.currentTarget.dataset.city;
        this.weatherData.currentCity = cityName;
        this.updateWeatherDisplay();
        
        const searchInput = document.getElementById('weather-search');
        if (searchInput) {
            searchInput.value = '';
        }
        
        this.hideCitySuggestions();
    }

    highlightSuggestion(e) {
        // Remove highlight from other suggestions
        document.querySelectorAll('.suggestion-item').forEach(item => {
            item.classList.remove('highlighted');
        });
        
        // Highlight current suggestion
        e.currentTarget.classList.add('highlighted');
    }

    hideCitySuggestions() {
        const suggestions = document.getElementById('search-suggestions');
        if (suggestions) {
            suggestions.classList.add('hidden');
        }
    }

    showForecastDetails(e) {
        // Show detailed forecast information
        const dayIndex = e.currentTarget.dataset.day;
        console.log(`Showing forecast details for day ${dayIndex}`);
    }

    hideForecastDetails() {
        // Hide forecast details
        console.log('Hiding forecast details');
    }

    // AUTHENTICATION SYSTEM - FIXED
    async handleAuthentication(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const environment = document.getElementById('environment').value;
        const mfaToken = document.getElementById('mfa-token').value;
        
        console.log('Authentication attempt:', { username, environment }); // Debug log
        
        this.showAuthLoadingState(true);
        
        try {
            // Simulate network delay
            await this.delay(800);
            
            const user = this.credentials.find(cred => 
                cred.username === username && cred.password === password
            );
            
            if (!user) {
                throw new Error('Invalid username or password');
            }
            
            console.log('User authenticated:', user.name); // Debug log
            
            // MFA validation (if token provided)
            if (mfaToken && !this.validateMFA(mfaToken)) {
                throw new Error('Invalid MFA token');
            }
            
            // Biometric authentication for high-privilege users
            if (user.requiresBiometric) {
                await this.performAdvancedBiometricAuth();
            }
            
            this.currentUser = { ...user, environment };
            this.isAuthenticated = true;
            
            console.log('Transitioning to command center'); // Debug log
            
            // Enhanced transition to command center
            await this.transitionToCommandCenter();
            
        } catch (error) {
            console.error('Authentication error:', error); // Debug log
            this.showAuthError(error.message);
        } finally {
            this.showAuthLoadingState(false);
        }
    }

    handleQuickAccess(e) {
        console.log('Quick access clicked:', e.target.dataset.demo); // Debug log
        
        const demoType = e.target.dataset.demo;
        const credentials = {
            admin: { username: 'admin', password: 'tlgt2024' },
            demo: { username: 'demo', password: 'demo' }
        };
        
        if (credentials[demoType]) {
            const usernameField = document.getElementById('username');
            const passwordField = document.getElementById('password');
            
            if (usernameField && passwordField) {
                usernameField.value = credentials[demoType].username;
                passwordField.value = credentials[demoType].password;
                
                // Auto-submit after brief delay
                setTimeout(() => {
                    const form = document.getElementById('auth-form');
                    if (form) {
                        const event = new Event('submit', { bubbles: true, cancelable: true });
                        form.dispatchEvent(event);
                    }
                }, 300);
            }
        }
    }

    validateMFA(token) {
        // Simulate MFA validation - accept any 6-digit number
        return /^\d{6}$/.test(token);
    }

    async performAdvancedBiometricAuth() {
        const biometricOverlay = document.getElementById('biometric-overlay');
        const progressFill = document.getElementById('biometric-progress');
        const statusText = document.getElementById('biometric-status');
        const percentText = document.getElementById('biometric-percent');
        
        if (!biometricOverlay) return;
        
        biometricOverlay.classList.remove('hidden');
        
        // Simulate progressive biometric scanning
        const steps = [
            { duration: 1000, status: 'Fingerprint Scan', indicators: ['fingerprint-check'] },
            { duration: 1500, status: 'Retina Analysis', indicators: ['retina-check'] },
            { duration: 1200, status: 'Voice Pattern', indicators: ['voice-check'] }
        ];
        
        let totalProgress = 0;
        
        for (const step of steps) {
            if (statusText) statusText.textContent = step.status;
            
            // Animate progress
            if (progressFill && percentText) {
                await this.animateProgress(progressFill, percentText, totalProgress, totalProgress + 33.33, step.duration);
            }
            totalProgress += 33.33;
            
            // Mark indicator as verified
            step.indicators.forEach(id => {
                const indicator = document.getElementById(id);
                if (indicator) indicator.classList.add('verified');
            });
            
            await this.delay(200);
        }
        
        // Final completion
        if (statusText) statusText.textContent = 'Verified';
        if (percentText) percentText.textContent = '100%';
        
        await this.delay(800);
        biometricOverlay.classList.add('hidden');
        
        // Reset for next time
        setTimeout(() => {
            document.querySelectorAll('.indicator').forEach(ind => ind.classList.remove('verified'));
        }, 1000);
    }

    async animateProgress(progressElement, textElement, startPercent, endPercent, duration) {
        const startTime = Date.now();
        const startValue = startPercent;
        const endValue = endPercent;
        
        return new Promise(resolve => {
            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                const currentValue = startValue + (endValue - startValue) * this.easeOutCubic(progress);
                const circumference = 2 * Math.PI * 50;
                const offset = circumference - (currentValue / 100) * circumference;
                
                progressElement.style.strokeDashoffset = offset;
                textElement.textContent = `${Math.round(currentValue)}%`;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            animate();
        });
    }

    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    showAuthLoadingState(loading) {
        const submitBtn = document.getElementById('auth-submit');
        const spinner = submitBtn?.querySelector('.loading-spinner');
        const btnText = submitBtn?.querySelector('.btn-text');
        
        if (loading && submitBtn) {
            if (spinner) spinner.classList.remove('hidden');
            if (btnText) btnText.textContent = 'Authenticating...';
            submitBtn.disabled = true;
        } else if (submitBtn) {
            if (spinner) spinner.classList.add('hidden');
            if (btnText) btnText.textContent = 'Authenticate';
            submitBtn.disabled = false;
        }
    }

    showAuthError(message) {
        const errorDiv = document.getElementById('auth-error');
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.classList.remove('hidden');
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                errorDiv.classList.add('hidden');
            }, 5000);
        }
    }

    async transitionToCommandCenter() {
        console.log('Starting transition to command center'); // Debug log
        
        const weatherApp = document.getElementById('weather-app');
        const authModal = document.getElementById('auth-modal');
        const commandCenter = document.getElementById('command-center');
        
        if (!weatherApp || !commandCenter) {
            console.error('Required elements not found for transition');
            return;
        }
        
        // Phase 1: Hide auth modal with fade
        if (authModal) {
            authModal.style.opacity = '0';
            await this.delay(300);
            authModal.classList.add('hidden');
        }
        
        // Phase 2: Fade out weather app
        weatherApp.style.opacity = '0';
        await this.delay(500);
        
        // Phase 3: Initialize command center
        weatherApp.classList.add('hidden');
        commandCenter.classList.remove('hidden');
        
        // Phase 4: Initialize command center systems
        this.initializeCommandCenter();
        
        // Phase 5: Animate command center entrance
        await this.delay(100);
        commandCenter.style.opacity = '1';
        
        // Phase 6: Trigger startup sequence
        await this.playStartupSequence();
        
        console.log('Command center transition complete'); // Debug log
    }

    async playStartupSequence() {
        console.log('Playing startup sequence'); // Debug log
        
        // Update user info
        const userNameElement = document.getElementById('user-name');
        const userRoleElement = document.getElementById('user-role');
        const userAvatarElement = document.getElementById('user-avatar');
        
        if (this.currentUser) {
            if (userNameElement) userNameElement.textContent = this.currentUser.name;
            if (userRoleElement) userRoleElement.textContent = this.currentUser.role.toUpperCase();
            if (userAvatarElement) {
                userAvatarElement.textContent = this.currentUser.name.split(' ').map(n => n[0]).join('');
            }
        }
        
        // Animate sidebar entrance
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.style.transform = 'translateX(-100%)';
            sidebar.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            await this.delay(200);
            sidebar.style.transform = 'translateX(0)';
        }
        
        // Animate header entrance
        const header = document.querySelector('.header');
        if (header) {
            header.style.transform = 'translateY(-100%)';
            header.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            await this.delay(400);
            header.style.transform = 'translateY(0)';
        }
        
        // Animate main content
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.style.opacity = '0';
            mainContent.style.transform = 'translateY(30px)';
            mainContent.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            await this.delay(600);
            mainContent.style.opacity = '1';
            mainContent.style.transform = 'translateY(0)';
        }
        
        // Start systems
        await this.delay(800);
        this.startAdvancedSystemAnimations();
    }

    // COMMAND CENTER INITIALIZATION
    initializeCommandCenter() {
        console.log('Initializing command center'); // Debug log
        
        this.initializeExecutiveDashboard();
        this.setupAdvancedInteractions();
        this.startRealTimeUpdates();
        this.initializeNotificationSystem();
    }

    initializeExecutiveDashboard() {
        console.log('Initializing executive dashboard'); // Debug log
        
        // Animate KPI counters
        setTimeout(() => this.animateKPICounters(), 1000);
        
        // Initialize capacity rings
        setTimeout(() => this.animateCapacityRings(), 1500);
        
        // Setup incident management
        this.initializeIncidentManagement();
        
        // Initialize global map
        this.initializeGlobalMap();
        
        // Create sparkline charts
        setTimeout(() => this.createSparklineCharts(), 2000);
    }

    animateKPICounters() {
        const kpis = this.applicationData.executiveMetrics.kpis;
        
        document.querySelectorAll('.metric-value.animated').forEach((element, index) => {
            const kpi = kpis[index];
            if (!kpi) return;
            
            const target = kpi.value;
            const unit = kpi.unit;
            
            this.animateCounterTo(element, 0, target, 2000, (value) => {
                if (unit === 'M') {
                    return `$${value.toFixed(2)}${unit}`;
                } else if (unit === '') {
                    return this.formatNumber(Math.round(value));
                } else {
                    return `${Math.round(value)}${unit}`;
                }
            });
        });
    }

    animateCounterTo(element, start, end, duration, formatter) {
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = start + (end - start) * this.easeOutCubic(progress);
            element.textContent = formatter(current);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    animateCapacityRings() {
        const rings = this.applicationData.executiveMetrics.capacityRings;
        
        rings.forEach((ring, index) => {
            const ringElement = document.getElementById(`${['tokens', 'cpu', 'queue'][index]}-ring-3d`);
            if (!ringElement) return;
            
            const circumference = 2 * Math.PI * 80; // radius = 80
            const progress = (ring.value / ring.max) * circumference;
            const offset = circumference - progress;
            
            // Start from full offset (empty) and animate to target
            ringElement.style.strokeDashoffset = circumference;
            ringElement.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            setTimeout(() => {
                ringElement.style.strokeDashoffset = offset;
            }, index * 300);
        });
    }

    createSparklineCharts() {
        if (typeof Chart === 'undefined') {
            console.warn('Chart.js not loaded, skipping sparkline creation');
            return;
        }
        
        const kpis = this.applicationData.executiveMetrics.kpis;
        
        kpis.forEach((kpi, index) => {
            const sparklineElement = document.getElementById(`${['agents', 'ops', 'content', 'revenue'][index]}-sparkline`);
            if (!sparklineElement) return;
            
            this.createSparklineChart(sparklineElement, kpi.sparkline, kpi.label);
        });
    }

    createSparklineChart(element, data, label) {
        const canvas = document.createElement('canvas');
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        element.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        
        try {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: data.map((_, i) => i),
                    datasets: [{
                        data: data,
                        borderColor: '#2291DD',
                        backgroundColor: 'rgba(34, 145, 221, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { display: false },
                        y: { display: false }
                    },
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(0, 11, 41, 0.9)',
                            titleColor: '#DBEAF5',
                            bodyColor: '#DBEAF5',
                            borderColor: '#2291DD',
                            borderWidth: 1
                        }
                    },
                    elements: {
                        point: {
                            hoverRadius: 6
                        }
                    },
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    }
                }
            });
        } catch (error) {
            console.warn('Error creating sparkline chart:', error);
        }
    }

    // Placeholder implementations for remaining methods
    setupIncidentManagement() {
        console.log('Setting up incident management');
    }

    initializeIncidentManagement() {
        console.log('Initializing incident management');
    }

    setupMapInteractions() {
        console.log('Setting up map interactions');
    }

    initializeGlobalMap() {
        console.log('Initializing global map');
    }

    setupFilterControls() {
        console.log('Setting up filter controls');
    }

    setupDragAndDrop() {
        console.log('Setting up drag and drop');
    }

    initializeCharts() {
        console.log('Initializing charts');
    }

    setupRealTimeUpdates() {
        console.log('Setting up real-time updates');
    }

    startRealTimeUpdates() {
        console.log('Starting real-time updates');
    }

    setupAdvancedInteractions() {
        console.log('Setting up advanced interactions');
    }

    initializeNotificationSystem() {
        console.log('Initializing notification system');
    }

    setupAdvancedAnimations() {
        console.log('Setting up advanced animations');
    }

    setupKeyboardShortcuts() {
        console.log('Setting up keyboard shortcuts');
    }

    startAdvancedSystemAnimations() {
        console.log('Starting advanced system animations');
        
        // Staggered animation for dashboard elements
        const elements = document.querySelectorAll('.metric-card.premium');
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px) scale(0.95)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0) scale(1)';
            }, index * 200);
        });
        
        // Animate dashboard panels
        const panels = document.querySelectorAll('.dashboard-panel');
        panels.forEach((panel, index) => {
            panel.style.opacity = '0';
            panel.style.transform = 'translateX(50px)';
            
            setTimeout(() => {
                panel.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                panel.style.opacity = '1';
                panel.style.transform = 'translateX(0)';
            }, 800 + index * 300);
        });
    }

    // MODULE NAVIGATION
    handleModuleNavigation(e) {
        e.preventDefault();
        
        const moduleId = e.currentTarget.getAttribute('data-module');
        if (moduleId) {
            this.switchToModule(moduleId);
        }
    }

    switchToModule(moduleId) {
        console.log('Switching to module:', moduleId);
        
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const activeNav = document.querySelector(`[data-module="${moduleId}"]`);
        if (activeNav) {
            activeNav.classList.add('active');
        }
        
        // Update content with smooth transition
        const currentModule = document.querySelector('.module.active');
        const targetModule = document.getElementById(`${moduleId}-module`);
        
        if (currentModule && targetModule && currentModule !== targetModule) {
            // Fade out current module
            currentModule.style.opacity = '0';
            currentModule.style.transform = 'translateX(-30px)';
            
            setTimeout(() => {
                currentModule.classList.remove('active');
                targetModule.classList.add('active');
                
                // Fade in target module
                targetModule.style.opacity = '0';
                targetModule.style.transform = 'translateX(30px)';
                
                setTimeout(() => {
                    targetModule.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    targetModule.style.opacity = '1';
                    targetModule.style.transform = 'translateX(0)';
                }, 50);
            }, 300);
        }
        
        // Update title
        const titleMap = {
            executive: 'Executive Dashboard',
            quantum: 'Quantum Control Center',
            creators: 'Creator Network Management',
            crypto: 'Cryptocurrency Operations',
            ecommerce: 'E-commerce Network',
            observability: 'System Observability',
            infrastructure: 'Infrastructure Management',
            compliance: 'Compliance & Security',
            settings: 'System Administration',
            command: 'Global Command Center'
        };
        
        const moduleTitle = document.getElementById('module-title');
        if (moduleTitle && titleMap[moduleId]) {
            moduleTitle.textContent = titleMap[moduleId];
        }
        
        this.currentModule = moduleId;
        
        // Module-specific initialization
        this.initializeModule(moduleId);
    }

    initializeModule(moduleId) {
        console.log('Initializing module:', moduleId);
        
        switch (moduleId) {
            case 'executive':
                this.initializeExecutiveDashboard();
                break;
            case 'quantum':
                this.initializeQuantumModule();
                break;
            case 'creators':
                this.initializeCreatorsModule();
                break;
            // Add other module initializations
        }
    }

    initializeQuantumModule() {
        console.log('Initializing Quantum Control Center...');
    }

    initializeCreatorsModule() {
        console.log('Initializing Creator Network Management...');
    }

    // COMMAND SYSTEM STUBS
    handleCommandInput(e) {
        console.log('Command input:', e.target.value);
    }

    handleCommandKeypress(e) {
        if (e.key === 'Enter') {
            console.log('Command entered:', e.target.value);
        }
    }

    toggleNotifications() {
        console.log('Toggle notifications');
    }

    toggleSidebar() {
        console.log('Toggle sidebar');
    }

    togglePasswordVisibility() {
        const passwordInput = document.getElementById('password');
        const toggleBtn = document.getElementById('password-toggle');
        
        if (passwordInput && toggleBtn) {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleBtn.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                toggleBtn.textContent = '👁️';
            }
        }
    }

    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            this.performLogout();
        }
    }

    async performLogout() {
        console.log('Performing logout');
        
        // Clear intervals
        if (this.realTimeInterval) {
            clearInterval(this.realTimeInterval);
            this.realTimeInterval = null;
        }
        
        // Clear animation frame
        if (this.particleSystem?.animationId) {
            cancelAnimationFrame(this.particleSystem.animationId);
        }
        
        // Reset state
        this.isAuthenticated = false;
        this.currentUser = null;
        this.state.selectedNode = null;
        
        // Animate logout
        const commandCenter = document.getElementById('command-center');
        const weatherApp = document.getElementById('weather-app');
        
        if (commandCenter && weatherApp) {
            commandCenter.style.opacity = '0';
            
            await this.delay(500);
            
            commandCenter.classList.add('hidden');
            weatherApp.classList.remove('hidden');
            
            // Reset forms
            const authForm = document.getElementById('auth-form');
            if (authForm) {
                authForm.reset();
            }
            
            document.querySelectorAll('.auth-error').forEach(error => error.classList.add('hidden'));
            
            await this.delay(100);
            weatherApp.style.opacity = '1';
        }
    }

    startPerformanceMonitoring() {
        console.log('Starting performance monitoring');
    }

    // UTILITY FUNCTIONS
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing TLGT App'); // Debug log
    
    // Add loading animation
    document.body.classList.add('loading');
    
    // Initialize app after brief delay
    setTimeout(() => {
        try {
            new TLGTApp();
            console.log('TLGT App initialized successfully'); // Debug log
        } catch (error) {
            console.error('Error initializing TLGT App:', error);
        }
        document.body.classList.remove('loading');
    }, 500);
});

// Add enhanced CSS for dynamic elements
const enhancedStyles = document.createElement('style');
enhancedStyles.textContent = `
    .loading {
        overflow: hidden;
    }
    
    .loading::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #00010D;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeOut 0.5s ease-out 0.5s forwards;
    }
    
    @keyframes fadeOut {
        to { opacity: 0; pointer-events: none; }
    }
    
    .suggestion-item.advanced {
        padding: 12px 16px;
        border-bottom: 1px solid #e5e7eb;
        cursor: pointer;
        transition: all 0.2s ease;
    }
    
    .suggestion-item.advanced:hover,
    .suggestion-item.highlighted {
        background: #f3f4f6;
        transform: translateX(4px);
    }
    
    .suggestion-main {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 4px;
    }
    
    .city-name {
        font-weight: 600;
        color: #1f2937;
    }
    
    .city-temp {
        font-weight: 700;
        color: #2291DD;
    }
    
    .suggestion-details {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: #6b7280;
    }
    
    .stealth-detected {
        animation: stealthPulse 0.6s ease-in-out;
    }
    
    @keyframes stealthPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
`;

document.head.appendChild(enhancedStyles);