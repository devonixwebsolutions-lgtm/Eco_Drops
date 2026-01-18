 // Mobile menu toggle
        const mobileMenu = document.getElementById('mobile-menu');
        const navList = document.querySelector('.navbar ul');
        const actions = document.querySelector('.navbar .actions');

        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navList.classList.toggle('active');
            actions.classList.toggle('active');
        });

        // Filter solutions by category
        function filterSolutions(category) {
            const buttons = document.querySelectorAll('.category-btn');
            const cards = document.querySelectorAll('.solution-card');
            
            // Update active button
            buttons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.textContent.toLowerCase().includes(category) || (category === 'all' && btn.textContent === 'All Solutions')) {
                    btn.classList.add('active');
                }
            });
            
            // Show/hide cards based on category
            cards.forEach(card => {
                if (category === 'all' || card.dataset.category.includes(category)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        // Open solution modal
        function openSolutionModal(solutionType) {
            const modal = document.getElementById('solutionModal');
            const modalContent = document.getElementById('solutionModalContent');
            
            // Different content based on solution type
            if (solutionType === 'rainwater') {
                modalContent.innerHTML = `
                    <h2>Rainwater Harvesting Systems</h2>
                    
                    <p>Our rainwater harvesting systems are designed to capture, filter, and store rainwater for various uses, significantly reducing dependence on municipal water supplies and lowering water bills.</p>
                    <p>Each system is custom-designed to match your specific requirements, taking into account roof area, rainfall patterns, and water usage needs. Our advanced filtration technology ensures the harvested water is clean and safe for its intended use.</p>
                    <h3>Key Components:</h3>
                    <ul>
                        <li>Collection gutters and downspouts</li>
                        <li>First-flush diverters to remove initial contaminated water</li>
                        <li>Multi-stage filtration systems</li>
                        <li>Storage tanks of various capacities</li>
                        <li>Pumping and distribution systems</li>
                        <li>Automated controls and monitoring</li>
                    </ul>
                    <h3>Benefits:</h3>
                    <ul>
                        <li>Reduces water bills by up to 50%</li>
                        <li>Provides backup water during shortages</li>
                        <li>Reduces stormwater runoff and erosion</li>
                        <li>Can be integrated with existing plumbing</li>
                        <li>Low maintenance requirements</li>
                    </ul>
                `;
            } else if (solutionType === 'purification') {
                modalContent.innerHTML = `
                    <h2>Water Purification Systems</h2>
                    
                    <p>Our advanced water purification systems utilize cutting-edge nanotechnology to remove contaminants at the molecular level, ensuring safe, clean water for all applications.</p>
                    <p>The systems are designed to handle various water sources, including rainwater, groundwater, and surface water. Our multi-stage filtration process removes bacteria, viruses, heavy metals, microplastics, and chemical contaminants.</p>
                    <h3>Technology Features:</h3>
                    <ul>
                        <li>Graphene oxide membrane filtration</li>
                        <li>UV disinfection systems</li>
                        <li>Activated carbon filters</li>
                        <li>Ion exchange for softening</li>
                        <li>Real-time water quality monitoring</li>
                        <li>Automatic backwashing and self-cleaning</li>
                    </ul>
                    <h3>Applications:</h3>
                    <ul>
                        <li>Drinking water purification</li>
                        <li>Process water for industrial use</li>
                        <li>Irrigation water treatment</li>
                        <li>Greywater recycling</li>
                        <li>Swimming pool filtration</li>
                    </ul>
                `;
            } else if (solutionType === 'smart') {
                modalContent.innerHTML = `
                    <h2>Smart Water Management</h2>
                    
                    <p>Our IoT-enabled smart water management systems revolutionize how organizations monitor, control, and optimize their water usage through real-time data and AI-powered analytics.</p>
                    <p>The system integrates sensors, meters, and control valves with a centralized management platform, providing complete visibility and control over water distribution networks.</p>
                    <h3>System Components:</h3>
                    <ul>
                        <li>Smart water meters and flow sensors</li>
                        <li>Pressure monitoring devices</li>
                        <li>Water quality sensors</li>
                        <li>Automated control valves</li>
                        <li>Leak detection systems</li>
                        <li>Cloud-based analytics platform</li>
                    </ul>
                    <h3>Capabilities:</h3>
                    <ul>
                        <li>Real-time monitoring and alerts</li>
                        <li>Predictive maintenance scheduling</li>
                        <li>Leak detection and localization</li>
                        <li>Water usage optimization</li>
                        <li>Mobile app for remote control</li>
                        <li>Integration with building management systems</li>
                    </ul>
                `;
            } else if (solutionType === 'greywater') {
                modalContent.innerHTML = `
                    <h2>Greywater Recycling</h2>
                   
                    <p>Our greywater recycling systems treat water from showers, sinks, and laundry for reuse in irrigation and toilet flushing, significantly reducing overall water consumption.</p>
                    <p>The systems use a combination of biological treatment, filtration, and disinfection to produce high-quality recycled water that meets all health and safety standards.</p>
                    <h3>Treatment Process:</h3>
                    <ul>
                        <li>Primary filtration to remove solids</li>
                        <li>Biological treatment using beneficial bacteria</li>
                        <li>Secondary filtration through sand and carbon</li>
                        <li>UV disinfection for pathogen removal</li>
                        <li>Quality monitoring and automated controls</li>
                    </ul>
                    <h3>Benefits:</h3>
                    <ul>
                        <li>Reduces water consumption by 30-40%</li>
                        <li>Lowers wastewater treatment costs</li>
                        <li>Conserves freshwater resources</li>
                        <li>Can be retrofitted to existing buildings</li>
                        <li>Minimal maintenance requirements</li>
                    </ul>
                `;
            } else if (solutionType === 'audit') {
                modalContent.innerHTML = `
                    <h2>Water Efficiency Audits</h2>
                    
                    <p>Our comprehensive water efficiency audits analyze your current water usage patterns, identify inefficiencies, and provide actionable recommendations for conservation and cost savings.</p>
                    <p>Our certified auditors use advanced tools and methodologies to conduct thorough assessments of your water infrastructure and usage practices.</p>
                    <h3>Audit Process:</h3>
                    <ul>
                        <li>Initial consultation and data collection</li>
                        <li>Site inspection and equipment assessment</li>
                        <li>Water usage analysis and benchmarking</li>
                        <li>Leak detection and pressure testing</li>
                        <li>Efficiency opportunity identification</li>
                        <li>Cost-benefit analysis of recommendations</li>
                    </ul>
                    <h3>Deliverables:</h3>
                    <ul>
                        <li>Detailed water usage report</li>
                        <li>Inventory of water-consuming equipment</li>
                        <li>List of identified leaks and inefficiencies</li>
                        <li>Prioritized recommendations for improvements</li>
                        <li>ROI calculations and payback periods</li>
                        <li>Implementation roadmap</li>
                    </ul>
                `;
            } else if (solutionType === 'irrigation') {
                modalContent.innerHTML = `
                    <h2>Smart Irrigation Systems</h2>
                   
                    <p>Our precision irrigation solutions use weather data, soil moisture sensors, and advanced control systems to optimize water usage in agricultural and landscape applications.</p>
                    <p>The systems deliver the right amount of water at the right time, maximizing crop yields while minimizing water waste and energy consumption.</p>
                    <h3>System Features:</h3>
                    <ul>
                        <li>Weather-based scheduling algorithms</li>
                        <li>Soil moisture sensor networks</li>
                        <li>Variable rate irrigation capabilities</li>
                        <li>Drip and micro-sprinkler options</li>
                        <li>Remote monitoring and control</li>
                        <li>Integration with farm management software</li>
                    </ul>
                    <h3>Benefits:</h3>
                    <ul>
                        <li>Reduces water usage by 30-50%</li>
                        <li>Improves crop yields by 15-25%</li>
                        <li>Lowers energy costs for pumping</li>
                        <li>Reduces fertilizer requirements</li>
                        <li>Minimizes water runoff and erosion</li>
                        <li>Provides detailed usage reports</li>
                    </ul>
                `;
            }
            
            modal.style.display = 'block';
        }

        // Open case study modal
        function openCaseStudy(caseStudyType) {
            const modal = document.getElementById('caseStudyModal');
            const modalContent = document.getElementById('caseStudyModalContent');
            
            // Different content based on case study type
            if (caseStudyType === 'commercial') {
                modalContent.innerHTML = `
                    <h2>Green Office Complex - Seattle, WA</h2>
                    
                    <p><strong>Challenge:</strong> A 50,000 sq ft commercial office building in Seattle was facing high water bills and wanted to achieve LEED Platinum certification.</p>
                    <p><strong>Solution:</strong> We implemented a comprehensive water management system including rainwater harvesting, greywater recycling, and smart water monitoring.</p>
                    <p><strong>Implementation:</strong> The project involved installing a 20,000-gallon rainwater harvesting system, greywater treatment for toilet flushing, and IoT sensors throughout the building for real-time monitoring.</p>
                    <p><strong>Results:</strong></p>
                    <ul>
                        <li>65% reduction in municipal water usage</li>
                        <li>$45,000 annual savings on water bills</li>
                        <li>Achieved LEED Platinum certification</li>
                        <li>Payback period of 3.5 years</li>
                        <li>Improved building sustainability rating</li>
                    </ul>
                    <p><strong>Testimonial:</strong> "EcoDrops transformed our water management approach. The systems they installed not only helped us achieve our sustainability goals but also provided significant cost savings." - Building Manager</p>
                `;
            } else if (caseStudyType === 'farm') {
                modalContent.innerHTML = `
                    <h2>Sustainable Farm - Central Valley, CA</h2>
                    
                    <p><strong>Challenge:</strong> A 500-acre farm in California's Central Valley was struggling with water restrictions and high irrigation costs during drought conditions.</p>
                    <p><strong>Solution:</strong> We designed and implemented a smart irrigation system with soil moisture sensors, weather-based scheduling, and precision drip irrigation.</p>
                    <p><strong>Implementation:</strong> The system included a network of 200 soil moisture sensors, weather stations, automated control valves, and a central management platform accessible via mobile app.</p>
                    <p><strong>Results:</strong></p>
                    <ul>
                        <li>40% reduction in water usage</li>
                        <li>20% increase in crop yields</li>
                        <li>$75,000 annual savings on water costs</li>
                        <li>Reduced energy consumption by 25%</li>
                        <li>Improved crop quality and consistency</li>
                    </ul>
                    <p><strong>Testimonial:</strong> "The smart irrigation system from EcoDrops has been a game-changer for our farm. We're growing more with less water, even during drought years." - Farm Owner</p>
                `;
            } else if (caseStudyType === 'community') {
                modalContent.innerHTML = `
                    <h2>Eco Community - Austin, TX</h2>
                    <p><strong>Challenge:</strong> A new 200-home sustainable community in Austin wanted to minimize its environmental footprint and reduce residents' utility costs.</p>
                    <p><strong>Solution:</strong> We created a community-wide water management system featuring rainwater harvesting, greywater recycling, and smart water monitoring for all homes.</p>
                    <p><strong>Implementation:</strong> The project included community rainwater collection systems, individual greywater treatment units, smart meters for each home, and a central management system.</p>
                    <p><strong>Results:</strong></p>
                    <ul>
                        <li>70% of irrigation needs met with rainwater</li>
                        <li>30% reduction in residents' water bills</li>
                        <li>Community achieved Net Zero Water certification</li>
                        <li>Increased property values by 15%</li>
                        <li>Reduced strain on municipal water system</li>
                    </ul>
                    <p><strong>Testimonial:</strong> "EcoDrops helped us create a truly sustainable community. Our residents love the lower bills, and we're proud of our environmental leadership." - Community Developer</p>
                `;
            }
            
            modal.style.display = 'block';
        }

        // Show contact form
        function showContactForm() {
            showNotification('Contact form coming soon! Please call us at +1 (555) 123-4567 for immediate assistance.', 'info');
        }

        // Close modal
        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Newsletter subscription
        function subscribeNewsletter(event) {
            event.preventDefault();
            const email = event.target.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with ${email}! You'll receive our newsletter soon.`, 'success');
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
            const solutionModal = document.getElementById('solutionModal');
            const caseStudyModal = document.getElementById('caseStudyModal');
            
            if (event.target == solutionModal) {
                solutionModal.style.display = 'none';
            }
            if (event.target == caseStudyModal) {
                caseStudyModal.style.display = 'none';
            }
        }