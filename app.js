// CRM Pro Application JavaScript - Indian Business Edition
class CRMApp {
    constructor() {
        this.leads = [];
        this.deals = [];
        this.campaigns = [];
        this.workflows = [];
        this.activities = [];
        this.charts = {};
        this.userData = {
            name: 'Admin User',
            company: 'CRM Pro India',
            lastLogin: new Date(),
            isAuthenticated: true
        };
        
        this.init();
    }

    init() {
        this.loadSampleData();
        this.loadStoredData();
        this.setupEventListeners();
        this.renderDashboard();
        this.addActivity('System initialized successfully');
        console.log('CRM App initialized with', this.leads.length, 'leads');
    }

    loadSampleData() {
        // Indian sample leads with realistic data
        this.leads = [
            {
                id: 1,
                name: "Rajesh Sharma",
                company: "TechnoSoft Solutions",
                email: "rajesh.sharma@technosoft.in",
                phone: "+91-98765-43210",
                position: "IT Director",
                city: "Mumbai",
                companySize: "501-1000",
                budget: "₹40,00,000-₹80,00,000",
                authority: "Decision Maker",
                engagement: "High",
                timeline: "1-3 months",
                source: "Website",
                status: "Qualified",
                score: 23,
                notes: "Interested in enterprise solution for Mumbai office expansion",
                lastContact: "2025-08-25",
                created: "2025-08-20"
            },
            {
                id: 2,
                name: "Priya Patel",
                company: "InfoBridge Technologies",
                email: "priya.patel@infobridge.co.in",
                phone: "+91-98654-32109",
                position: "Marketing Manager",
                city: "Bangalore",
                companySize: "201-500",
                budget: "₹8,00,000-₹20,00,000",
                authority: "Influencer",
                engagement: "Medium",
                timeline: "3-6 months",
                source: "Referral",
                status: "Contacted",
                score: 18,
                notes: "Needs approval from VP, budget discussion pending for Q4",
                lastContact: "2025-08-24",
                created: "2025-08-18"
            },
            {
                id: 3,
                name: "Amit Kumar",
                company: "DataMax Systems",
                email: "amit.kumar@datamax.in",
                phone: "+91-99876-54321",
                position: "CTO",
                city: "Delhi",
                companySize: "11-50",
                budget: "₹4,00,000-₹8,00,000",
                authority: "Decision Maker",
                engagement: "High",
                timeline: "Immediate",
                source: "Cold Call",
                status: "New",
                score: 21,
                notes: "Looking for quick implementation in Delhi office, urgent requirement",
                lastContact: "2025-08-26",
                created: "2025-08-26"
            },
            {
                id: 4,
                name: "Sneha Gupta",
                company: "CloudFirst India",
                email: "sneha.gupta@cloudfirst.in",
                phone: "+91-97531-86420",
                position: "VP Operations",
                city: "Hyderabad",
                companySize: "1000+",
                budget: "₹80,00,000+",
                authority: "Decision Maker",
                engagement: "Medium",
                timeline: "6-12 months",
                source: "Event",
                status: "Proposal",
                score: 22,
                notes: "Large enterprise opportunity, met at TechSummit Hyderabad",
                lastContact: "2025-08-23",
                created: "2025-08-15"
            },
            {
                id: 5,
                name: "Vikram Singh",
                company: "DigitalCore Solutions",
                email: "vikram.singh@digitalcore.in",
                phone: "+91-98147-25836",
                position: "IT Manager",
                city: "Pune",
                companySize: "51-200",
                budget: "Under ₹4,00,000",
                authority: "User",
                engagement: "Low",
                timeline: "12+ months",
                source: "Social Media",
                status: "Lost",
                score: 8,
                notes: "Budget constraints, may revisit next fiscal year",
                lastContact: "2025-08-20",
                created: "2025-08-10"
            },
            {
                id: 6,
                name: "Anita Reddy",
                company: "SmartTech Innovations",
                email: "anita.reddy@smarttech.co.in",
                phone: "+91-96385-74120",
                position: "CEO",
                city: "Chennai",
                companySize: "11-50",
                budget: "₹20,00,000-₹40,00,000",
                authority: "Decision Maker",
                engagement: "High",
                timeline: "1-3 months",
                source: "Referral",
                status: "Qualified",
                score: 24,
                notes: "Expanding to Chennai market, needs comprehensive solution",
                lastContact: "2025-08-25",
                created: "2025-08-22"
            }
        ];

        // Indian sample deals
        this.deals = [
            {
                id: 1,
                leadId: 1,
                title: "TechnoSoft Enterprise License",
                value: 4500000,
                stage: "Proposal",
                probability: 70,
                expectedCloseDate: "2025-09-15",
                created: "2025-08-20"
            },
            {
                id: 2,
                leadId: 4,
                title: "CloudFirst India Implementation",
                value: 9500000,
                stage: "Discovery",
                probability: 40,
                expectedCloseDate: "2025-12-01",
                created: "2025-08-15"
            },
            {
                id: 3,
                leadId: 3,
                title: "DataMax Quick Setup",
                value: 650000,
                stage: "Negotiation",
                probability: 85,
                expectedCloseDate: "2025-09-05",
                created: "2025-08-26"
            },
            {
                id: 4,
                leadId: 6,
                title: "SmartTech Chennai Expansion",
                value: 2800000,
                stage: "Prospect",
                probability: 60,
                expectedCloseDate: "2025-10-15",
                created: "2025-08-22"
            }
        ];

        // Indian sample campaigns
        this.campaigns = [
            {
                id: 1,
                name: "Diwali Special Offers 2025",
                type: "Email Sequence",
                status: "Active",
                sent: 1850,
                opened: 987,
                clicked: 234,
                converted: 45,
                created: "2025-08-01"
            },
            {
                id: 2,
                name: "Mumbai Tech Meetup Follow-up",
                type: "Newsletter",
                status: "Active",
                sent: 650,
                opened: 423,
                clicked: 87,
                converted: 18,
                created: "2025-08-10"
            },
            {
                id: 3,
                name: "Independence Day Campaign",
                type: "Promotional",
                status: "Completed",
                sent: 2100,
                opened: 1260,
                clicked: 315,
                converted: 67,
                created: "2025-08-05"
            }
        ];

        // Indian sample workflows
        this.workflows = [
            {
                id: 1,
                name: "Mumbai Lead Auto-Assignment",
                description: "Automatically assign Mumbai leads to regional sales team",
                trigger: "New Lead Created",
                conditions: "City = Mumbai",
                actions: "Assign to Mumbai Team, Send Welcome Email in Hindi/English",
                active: true
            },
            {
                id: 2,
                name: "High-Value Lead Alert",
                description: "Immediate follow-up for leads with budget > ₹50,00,000",
                trigger: "Lead Score Updated",
                conditions: "Budget > ₹50,00,000",
                actions: "Create Priority Task, Send SMS Alert to Sales Manager",
                active: true
            },
            {
                id: 3,
                name: "Festival Season Campaign",
                description: "Automated campaign trigger during Indian festivals",
                trigger: "Date-based Trigger",
                conditions: "Festival dates (Diwali, Holi, etc.)",
                actions: "Send Festival Greetings, Offer Special Discounts",
                active: true
            }
        ];

        // Sample activities with Indian context
        this.activities = [
            { text: "New lead Rajesh Sharma added from Mumbai", time: "2 hours ago" },
            { text: "Email campaign 'Diwali Special' sent to 1,850 leads", time: "4 hours ago" },
            { text: "Deal 'TechnoSoft License' moved to Proposal stage", time: "6 hours ago" },
            { text: "Priya Patel from Bangalore marked as Contacted", time: "1 day ago" },
            { text: "Quarterly report generated for Indian market", time: "2 days ago" }
        ];
    }

    loadStoredData() {
        try {
            const storedLeads = localStorage.getItem('crm_leads');
            const storedDeals = localStorage.getItem('crm_deals');
            const storedCampaigns = localStorage.getItem('crm_campaigns');
            
            if (storedLeads) {
                const parsed = JSON.parse(storedLeads);
                if (parsed && parsed.length > 0) {
                    this.leads = parsed;
                    this.addActivity('Loaded stored leads data');
                }
            }
            
            if (storedDeals) {
                const parsed = JSON.parse(storedDeals);
                if (parsed && parsed.length > 0) {
                    this.deals = parsed;
                    this.addActivity('Loaded stored deals data');
                }
            }
            
            if (storedCampaigns) {
                const parsed = JSON.parse(storedCampaigns);
                if (parsed && parsed.length > 0) {
                    this.campaigns = parsed;
                    this.addActivity('Loaded stored campaigns data');
                }
            }
        } catch (error) {
            console.error('Error loading stored data:', error);
        }
    }

    saveToStorage(key, data) {
        try {
            localStorage.setItem(`crm_${key}`, JSON.stringify(data));
        } catch (error) {
            console.error(`Failed to save ${key}:`, error);
        }
    }

    setupEventListeners() {
        // Navigation - Fixed event listener setup
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                console.log('Navigation clicked:', section);
                if (section) {
                    this.showSection(section);
                }
            });
        });

        // Forms - Fixed form submission
        document.addEventListener('DOMContentLoaded', () => {
            const addLeadForm = document.getElementById('addLeadForm');
            if (addLeadForm) {
                addLeadForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.addLead(new FormData(e.target));
                });
            }

            const addCampaignForm = document.getElementById('addCampaignForm');
            if (addCampaignForm) {
                addCampaignForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.addCampaign(new FormData(e.target));
                });
            }
        });

        // Filters
        const leadSearch = document.getElementById('leadSearch');
        const statusFilter = document.getElementById('statusFilter');
        const sourceFilter = document.getElementById('sourceFilter');
        const cityFilter = document.getElementById('cityFilter');
        
        if (leadSearch) leadSearch.addEventListener('input', () => this.filterLeads());
        if (statusFilter) statusFilter.addEventListener('change', () => this.filterLeads());
        if (sourceFilter) sourceFilter.addEventListener('change', () => this.filterLeads());
        if (cityFilter) cityFilter.addEventListener('change', () => this.filterLeads());

        // Modal close on outside click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Keyboard events
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
                    this.closeModal(modal.id);
                });
            }
        });
    }

    showSection(sectionName) {
        console.log('Showing section:', sectionName);
        
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-section="${sectionName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Show section
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
            console.log('Section activated:', sectionName);
        }

        // Render section content immediately
        switch(sectionName) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'leads':
                this.renderLeads();
                break;
            case 'pipeline':
                this.renderPipeline();
                break;
            case 'campaigns':
                this.renderCampaigns();
                break;
            case 'reports':
                this.renderReports();
                break;
            case 'workflows':
                this.renderWorkflows();
                break;
            case 'settings':
                this.renderSettings();
                break;
        }
        
        this.addActivity(`Navigated to ${sectionName} section`);
    }

    renderDashboard() {
        console.log('Rendering dashboard with', this.leads.length, 'leads');
        this.updateMetrics();
        this.renderActivity();
        // Delay chart rendering to ensure containers are visible
        setTimeout(() => {
            this.renderDashboardCharts();
        }, 100);
    }

    updateMetrics() {
        const totalLeads = this.leads.length;
        const hotLeads = this.leads.filter(lead => lead.score >= 20).length;
        const wonDeals = this.deals.filter(deal => deal.stage === 'Closed Won').length;
        const totalDeals = this.deals.length;
        const conversionRate = totalDeals > 0 ? Math.round((wonDeals / totalDeals) * 100) : 18;
        const pipelineValue = this.deals.reduce((sum, deal) => sum + deal.value, 0);

        // Update DOM elements
        const totalLeadsEl = document.getElementById('totalLeads');
        const hotLeadsEl = document.getElementById('hotLeads');
        const conversionRateEl = document.getElementById('conversionRate');
        const pipelineValueEl = document.getElementById('pipelineValue');

        if (totalLeadsEl) {
            totalLeadsEl.textContent = totalLeads;
            console.log('Updated total leads:', totalLeads);
        }
        if (hotLeadsEl) hotLeadsEl.textContent = hotLeads;
        if (conversionRateEl) conversionRateEl.textContent = `${conversionRate}%`;
        if (pipelineValueEl) pipelineValueEl.textContent = this.formatCurrency(pipelineValue);
    }

    renderActivity() {
        const container = document.getElementById('activityFeed');
        if (!container) return;
        
        container.innerHTML = this.activities.slice(0, 5).map(activity => `
            <div class="activity-item">
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `).join('');
        console.log('Activity feed rendered');
    }

    renderDashboardCharts() {
        this.renderLeadSourceChart();
        this.renderConversionChart();
    }

    renderLeadSourceChart() {
        const ctx = document.getElementById('leadSourceChart');
        if (!ctx) return;

        const sources = {};
        this.leads.forEach(lead => {
            sources[lead.source] = (sources[lead.source] || 0) + 1;
        });

        if (this.charts.leadSource) {
            this.charts.leadSource.destroy();
        }

        this.charts.leadSource = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(sources),
                datasets: [{
                    data: Object.values(sources),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderConversionChart() {
        const ctx = document.getElementById('conversionChart');
        if (!ctx) return;

        if (this.charts.conversion) {
            this.charts.conversion.destroy();
        }

        this.charts.conversion = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
                datasets: [{
                    label: 'Conversions',
                    data: [18, 25, 22, 35, 28, 42, 38, 45],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    renderLeads() {
        console.log('Rendering leads section');
        this.filterLeads();
    }

    filterLeads() {
        const searchInput = document.getElementById('leadSearch');
        const statusSelect = document.getElementById('statusFilter');
        const sourceSelect = document.getElementById('sourceFilter');
        const citySelect = document.getElementById('cityFilter');

        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const statusFilter = statusSelect ? statusSelect.value : '';
        const sourceFilter = sourceSelect ? sourceSelect.value : '';
        const cityFilter = citySelect ? citySelect.value : '';

        let filteredLeads = this.leads.filter(lead => {
            const matchesSearch = !searchTerm || 
                lead.name.toLowerCase().includes(searchTerm) ||
                lead.company.toLowerCase().includes(searchTerm) ||
                lead.email.toLowerCase().includes(searchTerm) ||
                lead.city.toLowerCase().includes(searchTerm);
            
            const matchesStatus = !statusFilter || lead.status === statusFilter;
            const matchesSource = !sourceFilter || lead.source === sourceFilter;
            const matchesCity = !cityFilter || lead.city === cityFilter;

            return matchesSearch && matchesStatus && matchesSource && matchesCity;
        });

        this.renderLeadsTable(filteredLeads);
    }

    renderLeadsTable(leads) {
        const tbody = document.getElementById('leadsTableBody');
        if (!tbody) return;

        tbody.innerHTML = leads.map(lead => `
            <tr>
                <td><strong>${lead.name}</strong></td>
                <td>${lead.company}</td>
                <td>${lead.city}</td>
                <td>
                    <span class="lead-score ${this.getScoreClass(lead.score)}">${lead.score}</span>
                </td>
                <td><span class="status status--${this.getStatusClass(lead.status)}">${lead.status}</span></td>
                <td>${lead.source}</td>
                <td>${this.formatDate(lead.lastContact)}</td>
                <td>
                    <button class="action-btn" onclick="crm.viewLead(${lead.id})">View</button>
                    <button class="action-btn" onclick="crm.editLead(${lead.id})">Edit</button>
                    <button class="action-btn danger" onclick="crm.deleteLead(${lead.id})">Delete</button>
                </td>
            </tr>
        `).join('');
        
        console.log('Leads table rendered with', leads.length, 'leads');
    }

    renderPipeline() {
        console.log('Rendering pipeline');
        const stages = ['Prospect', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won'];
        
        stages.forEach(stage => {
            const containerId = `${stage.toLowerCase().replace(' ', '-')}-deals`;
            const container = document.getElementById(containerId);
            if (!container) return;
            
            const stageDeals = this.deals.filter(deal => deal.stage === stage);
            
            container.innerHTML = stageDeals.map(deal => {
                const lead = this.leads.find(l => l.id === deal.leadId);
                return `
                    <div class="deal-card" draggable="true" data-deal-id="${deal.id}">
                        <div class="deal-title">${deal.title}</div>
                        <div class="deal-value">${this.formatCurrency(deal.value)}</div>
                        <div class="deal-meta">
                            <span>${lead ? lead.company : 'Unknown'}</span>
                            <span>${deal.probability}%</span>
                        </div>
                    </div>
                `;
            }).join('');

            // Update deal count
            const column = container.closest('.pipeline-column');
            const countSpan = column ? column.querySelector('.deal-count') : null;
            if (countSpan) {
                countSpan.textContent = stageDeals.length;
            }
        });

        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        const dealCards = document.querySelectorAll('.deal-card');
        const columns = document.querySelectorAll('.deals-container');

        dealCards.forEach(card => {
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', e.target.dataset.dealId);
            });
        });

        columns.forEach(column => {
            column.addEventListener('dragover', (e) => {
                e.preventDefault();
            });

            column.addEventListener('drop', (e) => {
                e.preventDefault();
                const dealId = parseInt(e.dataTransfer.getData('text/plain'));
                const newStage = column.closest('.pipeline-column').dataset.stage;
                this.moveDeal(dealId, newStage);
            });
        });
    }

    moveDeal(dealId, newStage) {
        const deal = this.deals.find(d => d.id === dealId);
        if (deal) {
            deal.stage = newStage;
            this.saveToStorage('deals', this.deals);
            this.addActivity(`Deal "${deal.title}" moved to ${newStage}`);
            this.renderPipeline();
        }
    }

    renderCampaigns() {
        console.log('Rendering campaigns');
        this.updateCampaignStats();
        this.renderCampaignsList();
    }

    updateCampaignStats() {
        const totalSent = this.campaigns.reduce((sum, c) => sum + c.sent, 0);
        const totalOpened = this.campaigns.reduce((sum, c) => sum + c.opened, 0);
        const totalClicked = this.campaigns.reduce((sum, c) => sum + c.clicked, 0);
        const totalConverted = this.campaigns.reduce((sum, c) => sum + c.converted, 0);

        const sentEl = document.getElementById('totalSent');
        const openedEl = document.getElementById('totalOpened');
        const clickedEl = document.getElementById('totalClicked');
        const convertedEl = document.getElementById('totalConverted');

        if (sentEl) sentEl.textContent = totalSent.toLocaleString();
        if (openedEl) openedEl.textContent = totalOpened.toLocaleString();
        if (clickedEl) clickedEl.textContent = totalClicked.toLocaleString();
        if (convertedEl) convertedEl.textContent = totalConverted.toLocaleString();
    }

    renderCampaignsList() {
        const container = document.getElementById('campaignsList');
        if (!container) return;

        container.innerHTML = this.campaigns.map(campaign => {
            const openRate = ((campaign.opened / campaign.sent) * 100).toFixed(1);
            const clickRate = campaign.opened > 0 ? ((campaign.clicked / campaign.opened) * 100).toFixed(1) : 0;
            const conversionRate = ((campaign.converted / campaign.sent) * 100).toFixed(1);

            return `
                <div class="campaign-card">
                    <div class="campaign-header">
                        <div>
                            <div class="campaign-title">${campaign.name}</div>
                            <div class="campaign-type">${campaign.type}</div>
                        </div>
                        <span class="status status--${campaign.status.toLowerCase()}">${campaign.status}</span>
                    </div>
                    <div class="campaign-metrics">
                        <div class="campaign-metric">
                            <div class="campaign-metric-value">${campaign.sent.toLocaleString()}</div>
                            <div class="campaign-metric-label">Sent</div>
                        </div>
                        <div class="campaign-metric">
                            <div class="campaign-metric-value">${openRate}%</div>
                            <div class="campaign-metric-label">Open Rate</div>
                        </div>
                        <div class="campaign-metric">
                            <div class="campaign-metric-value">${clickRate}%</div>
                            <div class="campaign-metric-label">Click Rate</div>
                        </div>
                        <div class="campaign-metric">
                            <div class="campaign-metric-value">${conversionRate}%</div>
                            <div class="campaign-metric-label">Conversion Rate</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderReports() {
        console.log('Rendering reports');
        setTimeout(() => {
            this.renderFunnelChart();
            this.renderSourcePerformanceChart();
            this.renderVelocityChart();
            this.renderForecastChart();
        }, 100);
    }

    renderFunnelChart() {
        const ctx = document.getElementById('funnelChart');
        if (!ctx) return;

        if (this.charts.funnel) {
            this.charts.funnel.destroy();
        }

        this.charts.funnel = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Leads', 'Qualified', 'Proposal', 'Negotiation', 'Won'],
                datasets: [{
                    label: 'Count',
                    data: [
                        this.leads.length,
                        this.leads.filter(l => l.status === 'Qualified').length,
                        this.deals.filter(d => d.stage === 'Proposal').length,
                        this.deals.filter(d => d.stage === 'Negotiation').length,
                        this.deals.filter(d => d.stage === 'Closed Won').length
                    ],
                    backgroundColor: '#1FB8CD'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    renderSourcePerformanceChart() {
        const ctx = document.getElementById('sourcePerformanceChart');
        if (!ctx) return;

        const sourceData = {};
        this.leads.forEach(lead => {
            if (!sourceData[lead.source]) {
                sourceData[lead.source] = { leads: 0, avgScore: 0, totalScore: 0 };
            }
            sourceData[lead.source].leads++;
            sourceData[lead.source].totalScore += lead.score;
        });

        Object.keys(sourceData).forEach(source => {
            sourceData[source].avgScore = sourceData[source].totalScore / sourceData[source].leads;
        });

        if (this.charts.sourcePerformance) {
            this.charts.sourcePerformance.destroy();
        }

        this.charts.sourcePerformance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(sourceData),
                datasets: [
                    {
                        label: 'Lead Count',
                        data: Object.values(sourceData).map(d => d.leads),
                        backgroundColor: '#1FB8CD',
                        yAxisID: 'y'
                    },
                    {
                        label: 'Avg Score',
                        data: Object.values(sourceData).map(d => d.avgScore),
                        backgroundColor: '#FFC185',
                        type: 'line',
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left'
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        grid: {
                            drawOnChartArea: false
                        }
                    }
                }
            }
        });
    }

    renderVelocityChart() {
        const ctx = document.getElementById('velocityChart');
        if (!ctx) return;

        if (this.charts.velocity) {
            this.charts.velocity.destroy();
        }

        this.charts.velocity = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Average Deal Velocity (Days)',
                    data: [52, 48, 45, 42],
                    borderColor: '#B4413C',
                    backgroundColor: 'rgba(180, 65, 60, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    renderForecastChart() {
        const ctx = document.getElementById('forecastChart');
        if (!ctx) return;

        if (this.charts.forecast) {
            this.charts.forecast.destroy();
        }

        this.charts.forecast = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'Projected Revenue',
                        data: [1500000, 1800000, 1650000, 2200000],
                        backgroundColor: '#5D878F'
                    },
                    {
                        label: 'Actual Revenue',
                        data: [1450000, 1750000, null, null],
                        backgroundColor: '#1FB8CD'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 100000).toFixed(1) + 'L';
                            }
                        }
                    }
                }
            }
        });
    }

    renderWorkflows() {
        console.log('Rendering workflows');
        const container = document.getElementById('workflowRules');
        if (!container) return;

        container.innerHTML = this.workflows.map(workflow => `
            <div class="workflow-rule">
                <div class="workflow-header">
                    <div class="workflow-name">${workflow.name}</div>
                    <div class="workflow-toggle">
                        <label class="toggle-switch">
                            <input type="checkbox" ${workflow.active ? 'checked' : ''} 
                                   onchange="crm.toggleWorkflow(${workflow.id})">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                </div>
                <div class="workflow-description">${workflow.description}</div>
                <div class="workflow-conditions">
                    <strong>Trigger:</strong> ${workflow.trigger}<br>
                    <strong>Conditions:</strong> ${workflow.conditions}<br>
                    <strong>Actions:</strong> ${workflow.actions}
                </div>
            </div>
        `).join('');
    }

    renderSettings() {
        console.log('Rendering settings');
        this.updateSystemStatus();
    }

    updateSystemStatus() {
        const statusContainer = document.getElementById('systemStatus');
        if (statusContainer) {
            const indicators = statusContainer.querySelectorAll('.status-indicator');
            indicators.forEach(indicator => {
                indicator.classList.add('active');
            });
        }
    }

    // Modal Methods - Fixed
    showModal(modalId) {
        console.log('Showing modal:', modalId);
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    closeModal(modalId) {
        console.log('Closing modal:', modalId);
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    // Lead Management - Fixed
    addLead(formData) {
        try {
            const leadData = {
                id: Date.now(),
                name: formData.get('name'),
                company: formData.get('company'),
                email: formData.get('email'),
                phone: formData.get('phone') || '',
                position: formData.get('position') || '',
                city: formData.get('city') || 'Mumbai',
                companySize: formData.get('companySize') || '1-10',
                budget: formData.get('budget') || 'Under ₹4,00,000',
                authority: formData.get('authority') || 'User',
                engagement: 'Medium',
                timeline: formData.get('timeline') || '12+ months',
                source: formData.get('source') || 'Website',
                status: 'New',
                notes: formData.get('notes') || '',
                lastContact: new Date().toISOString().split('T')[0],
                created: new Date().toISOString().split('T')[0]
            };

            leadData.score = this.calculateLeadScore(leadData);
            this.leads.push(leadData);
            this.saveToStorage('leads', this.leads);
            this.addActivity(`New lead ${leadData.name} from ${leadData.city} added with score ${leadData.score}`);
            this.closeModal('addLeadModal');
            
            // Refresh current view
            const currentSection = document.querySelector('.content-section.active');
            if (currentSection) {
                if (currentSection.id === 'leads') {
                    this.renderLeads();
                } else if (currentSection.id === 'dashboard') {
                    this.updateMetrics();
                }
            }
            
            // Reset form
            const form = document.getElementById('addLeadForm');
            if (form) form.reset();
            
            alert(`Lead ${leadData.name} added successfully with score ${leadData.score}!`);
            
        } catch (error) {
            console.error('Error adding lead:', error);
            alert('Failed to add lead. Please try again.');
        }
    }

    calculateLeadScore(lead) {
        let score = 0;
        
        // Company Size (1-5 points)
        const sizeScores = {
            '1-10': 1, '11-50': 2, '51-200': 3,
            '201-500': 4, '501-1000': 5, '1000+': 5
        };
        score += sizeScores[lead.companySize] || 1;

        // Budget (1-5 points) 
        const budgetScores = {
            'Under ₹4,00,000': 1, '₹4,00,000-₹8,00,000': 2,
            '₹8,00,000-₹20,00,000': 3, '₹20,00,000-₹40,00,000': 4,
            '₹40,00,000-₹80,00,000': 5, '₹80,00,000+': 5
        };
        score += budgetScores[lead.budget] || 1;

        // Authority (1-5 points)
        const authorityScores = {
            'User': 1, 'Influencer': 3, 'Decision Maker': 5
        };
        score += authorityScores[lead.authority] || 1;

        // Timeline (1-5 points)
        const timelineScores = {
            'Immediate': 5, '1-3 months': 4, '3-6 months': 3,
            '6-12 months': 2, '12+ months': 1
        };
        score += timelineScores[lead.timeline] || 1;

        // Metro city bonus
        const metroCities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata'];
        if (metroCities.includes(lead.city)) {
            score += 2;
        }

        return Math.min(score + 3, 25); // Base 3 points + calculated, max 25
    }

    addCampaign(formData) {
        try {
            const campaign = {
                id: Date.now(),
                name: formData.get('name'),
                type: formData.get('type') || 'Email Sequence',
                audience: formData.get('audience') || 'All Leads',
                status: 'Active',
                sent: 0,
                opened: 0,
                clicked: 0,
                converted: 0,
                created: new Date().toISOString().split('T')[0]
            };

            // Calculate audience size
            let audienceSize = this.leads.length;
            if (campaign.audience.includes('Mumbai')) audienceSize = this.leads.filter(l => l.city === 'Mumbai').length;
            if (campaign.audience.includes('Bangalore')) audienceSize = this.leads.filter(l => l.city === 'Bangalore').length;
            if (campaign.audience.includes('Hot')) audienceSize = this.leads.filter(l => l.score >= 20).length;

            // Simulate performance
            campaign.sent = audienceSize || 100;
            campaign.opened = Math.floor(campaign.sent * (0.35 + Math.random() * 0.25));
            campaign.clicked = Math.floor(campaign.opened * (0.12 + Math.random() * 0.18));
            campaign.converted = Math.floor(campaign.clicked * (0.08 + Math.random() * 0.12));

            this.campaigns.push(campaign);
            this.saveToStorage('campaigns', this.campaigns);
            this.addActivity(`Email campaign "${campaign.name}" created and sent to ${campaign.sent} leads`);
            this.closeModal('addCampaignModal');
            
            // Refresh current view
            const currentSection = document.querySelector('.content-section.active');
            if (currentSection && currentSection.id === 'campaigns') {
                this.renderCampaigns();
            }
            
            // Reset form
            const form = document.getElementById('addCampaignForm');
            if (form) form.reset();
            
            alert(`Campaign "${campaign.name}" launched successfully to ${campaign.sent} recipients!`);
            
        } catch (error) {
            console.error('Error adding campaign:', error);
            alert('Failed to create campaign. Please try again.');
        }
    }

    // Enhanced backup and restore
    backupData() {
        try {
            const backupData = {
                leads: this.leads,
                deals: this.deals,
                campaigns: this.campaigns,
                workflows: this.workflows,
                timestamp: new Date().toISOString(),
                version: '2.0',
                region: 'India'
            };
            
            const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `crm-backup-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.addActivity('Complete data backup created and downloaded');
            alert('Data backup created successfully!');
        } catch (error) {
            console.error('Backup failed:', error);
            alert('Backup failed. Please try again.');
        }
    }

    addActivity(text) {
        this.activities.unshift({
            text: text,
            time: 'Just now'
        });
        
        if (this.activities.length > 10) {
            this.activities = this.activities.slice(0, 10);
        }
        
        // Update activity feed if visible
        const activityFeed = document.getElementById('activityFeed');
        if (activityFeed && document.getElementById('dashboard').classList.contains('active')) {
            this.renderActivity();
        }
    }

    // Utility Functions
    getScoreClass(score) {
        if (score >= 20) return 'hot';
        if (score >= 15) return 'warm';
        return 'cold';
    }

    getStatusClass(status) {
        const statusMap = {
            'New': 'info', 'Contacted': 'warning', 'Qualified': 'success',
            'Proposal': 'warning', 'Won': 'success', 'Lost': 'error'
        };
        return statusMap[status] || 'info';
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }

    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    // Export Functions
    exportLeads() {
        const csvContent = this.convertToCSV(this.leads);
        this.downloadCSV(csvContent, `leads-export-${new Date().toISOString().split('T')[0]}.csv`);
        this.addActivity('Leads data exported to CSV');
        alert('Leads exported successfully!');
    }

    exportReports() {
        const reportData = [{
            totalLeads: this.leads.length,
            hotLeads: this.leads.filter(l => l.score >= 20).length,
            pipelineValue: this.deals.reduce((sum, deal) => sum + deal.value, 0),
            campaigns: this.campaigns.length,
            exportDate: new Date().toISOString(),
            region: 'India'
        }];
        
        const csvContent = this.convertToCSV(reportData);
        this.downloadCSV(csvContent, `crm-report-${new Date().toISOString().split('T')[0]}.csv`);
        this.addActivity('Comprehensive CRM report exported');
        alert('Report exported successfully!');
    }

    convertToCSV(data) {
        if (!data.length) return '';
        const headers = Object.keys(data[0]);
        const csvRows = [headers.join(',')];
        data.forEach(row => {
            const values = headers.map(header => {
                const value = row[header];
                return typeof value === 'string' ? `"${value}"` : value;
            });
            csvRows.push(values.join(','));
        });
        return csvRows.join('\n');
    }

    downloadCSV(csvContent, filename) {
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    }

    // Public methods for HTML event handlers
    viewLead(leadId) {
        const lead = this.leads.find(l => l.id === leadId);
        if (lead) {
            alert(`Lead Details:\n\nName: ${lead.name}\nCompany: ${lead.company}\nCity: ${lead.city}\nEmail: ${lead.email}\nPhone: ${lead.phone}\nScore: ${lead.score}\nStatus: ${lead.status}\nBudget: ${lead.budget}\nNotes: ${lead.notes}`);
        }
    }

    editLead(leadId) {
        alert('Lead editor would open with pre-filled form data for editing.');
    }

    deleteLead(leadId) {
        if (confirm('Are you sure you want to delete this lead?')) {
            const lead = this.leads.find(l => l.id === leadId);
            this.leads = this.leads.filter(l => l.id !== leadId);
            this.saveToStorage('leads', this.leads);
            this.addActivity(`Lead ${lead ? lead.name : 'Unknown'} deleted`);
            this.renderLeads();
            this.updateMetrics();
            alert('Lead deleted successfully!');
        }
    }

    toggleWorkflow(workflowId) {
        const workflow = this.workflows.find(w => w.id === workflowId);
        if (workflow) {
            workflow.active = !workflow.active;
            this.addActivity(`Workflow "${workflow.name}" ${workflow.active ? 'activated' : 'deactivated'}`);
        }
    }

    // Button handlers - Fixed
    showAddLeadModal() {
        this.showModal('addLeadModal');
    }

    showAddCampaignModal() {
        this.showModal('addCampaignModal');
    }

    refreshPipeline() {
        this.renderPipeline();
        this.addActivity('Sales pipeline refreshed');
        alert('Pipeline refreshed successfully!');
    }
}

// Initialize the CRM application
const crm = new CRMApp();

// Global functions for HTML event handlers
window.showAddLeadModal = () => crm.showAddLeadModal();
window.showAddCampaignModal = () => crm.showAddCampaignModal();
window.showAddDealModal = () => alert('Deal creation form would open with lead selection.');
window.showTemplatesModal = () => alert('Email template library would show available templates.');
window.showAddWorkflowModal = () => alert('Workflow builder would open with drag-and-drop interface.');
window.refreshPipeline = () => crm.refreshPipeline();
window.exportLeads = () => crm.exportLeads();
window.exportReports = () => crm.exportReports();
window.closeModal = (modalId) => crm.closeModal(modalId);

// Make sure CRM app is available globally
window.crm = crm;