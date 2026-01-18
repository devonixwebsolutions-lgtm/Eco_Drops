 // Mobile menu toggle
        const mobileMenu = document.getElementById('mobile-menu');
        const navList = document.querySelector('.navbar ul');
        const actions = document.querySelector('.navbar .actions');

        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navList.classList.toggle('active');
            actions.classList.toggle('active');
        });

        // Modal functions
        function openDevProject(projectId) {
            const modal = document.getElementById('devModal');
            const modalContent = document.getElementById('devModalContent');
            
            // Different content based on project ID
            if (projectId === 'project1') {
                modalContent.innerHTML = `
                    <h2>Smart Water Grid Initiative</h2>
                    
                    <p>Our Smart Water Grid project is at the forefront of urban water management innovation. By integrating IoT sensors, AI analytics, and real-time monitoring systems, we're creating an intelligent water distribution network that optimizes usage, detects leaks, and ensures equitable distribution across communities.</p>
                    <p>The system uses advanced machine learning algorithms to predict water demand patterns and identify potential system failures before they occur. This proactive approach significantly reduces water loss and improves service reliability.</p>
                    <p>Key features include:</p>
                    <ul>
                        <li>Real-time pressure and flow monitoring</li>
                        <li>Leak detection and localization</li>
                        <li>Water quality monitoring</li>
                        <li>Demand forecasting and optimization</li>
                        <li>Consumer usage analytics</li>
                    </ul>
                    <p>Currently in the development phase, we're working on scaling the system for deployment in three pilot cities next year.</p>
                `;
            } else if (projectId === 'project2') {
                modalContent.innerHTML = `
                    <h2>Advanced Nanofiltration System</h2>
                    
                    <p>Building on our breakthrough research in nanotechnology, this project focuses on developing a next-generation water filtration system using graphene oxide membranes. The system is designed to remove contaminants at the molecular level while maintaining high flow rates and low energy consumption.</p>
                    <p>Our graphene oxide membranes have shown exceptional performance in removing microplastics, pharmaceutical residues, and heavy metals that conventional filtration systems miss. The technology is particularly effective in addressing emerging contaminants that pose significant health risks.</p>
                    <p>Key innovations include:</p>
                    <ul>
                        <li>Self-cleaning membrane technology</li>
                        <li>Low-pressure operation for energy efficiency</li>
                        <li>Modular design for scalability</li>
                        <li>Real-time fouling detection</li>
                        <li>Automated backwash system</li>
                    </ul>
                    <p>Currently in the testing phase, our prototypes have demonstrated 99.7% contaminant removal rates while maintaining flow rates three times higher than conventional systems.</p>
                `;
            } else if (projectId === 'project3') {
                modalContent.innerHTML = `
                    <h2>Community Rainwater Harvesting 2.0</h2>
                    
                    <p>This project aims to enhance our existing rainwater harvesting solutions with smart technology integration. The new system will include automated filtration, real-time water quality monitoring, and IoT-connected storage tanks that optimize water usage based on weather forecasts and community needs.</p>
                    <p>Our approach focuses on creating a sustainable, community-managed water resource that reduces dependence on municipal supplies and provides resilience during drought conditions. The system is designed to be affordable, easy to maintain, and adaptable to different community sizes and needs.</p>
                    <p>Key features include:</p>
                    <ul>
                        <li>Smart collection and filtration systems</li>
                        <li>Real-time water quality monitoring</li>
                        <li>Weather-integrated usage optimization</li>
                        <li>Community management dashboard</li>
                        <li>Mobile app for monitoring and control</li>
                    </ul>
                    <p>Currently in the planning phase, we're conducting feasibility studies and community consultations to ensure the system meets local requirements and cultural contexts.</p>
                `;
            }
            
            modal.style.display = 'block';
        }

        function openProjectDetails() {
            const modal = document.getElementById('projectModal');
            const modalContent = document.getElementById('projectModalContent');
            modalContent.innerHTML = `
                <h2>Smart Water Grid Initiative</h2>
                
                <p>The Smart Water Grid Initiative is our flagship development project aimed at revolutionizing urban water management through advanced technology integration. This project represents a significant leap forward in creating sustainable, efficient, and resilient water distribution systems.</p>
                <p>Our approach combines IoT sensors, artificial intelligence, and real-time data analytics to create an intelligent water network that can adapt to changing conditions, predict issues before they occur, and optimize water distribution based on actual demand.</p>
                <h3>Project Goals</h3>
                <ul>
                    <li>Reduce water loss through leaks by 40%</li>
                    <li>Improve service reliability by 60%</li>
                    <li>Optimize energy consumption in water distribution</li>
                    <li>Provide equitable water access to all communities</li>
                    <li>Create a scalable model for global implementation</li>
                </ul>
                <h3>Current Status</h3>
                <p>The project is currently in the development phase with 65% completion. We have successfully developed the core technology platform and are now working on pilot implementations in three partner cities.</p>
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Overall Progress</span>
                        <span>65%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress" style="width: 65%;"></div>
                    </div>
                </div>
            `;
            modal.style.display = 'block';
        }

        function supportProject() {
            showNotification('Thank you for your interest in supporting our project! Our team will contact you shortly.', 'success');
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Newsletter subscription
        function subscribeNewsletter(event) {
            event.preventDefault();
            const email = event.target.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with ${email}! You'll receive our development updates soon.`, 'success');
            event.target.reset();
        }

        // Notification function
        function showNotification(message, type = 'info') {
            const notification = document.getElementById('notification');
            const notificationMessage = document.getElementById('notificationMessage');
            notificationMessage.textContent = message;
            notification.className = 'notification ' + type;
            notification.classList.add('show');

            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            const devModal = document.getElementById('devModal');
            const projectModal = document.getElementById('projectModal');
            
            if (event.target == devModal) {
                devModal.style.display = 'none';
            }
            if (event.target == projectModal) {
                projectModal.style.display = 'none';
            }
        }