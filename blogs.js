document.addEventListener('DOMContentLoaded', function() {
            const mobileMenu = document.getElementById('mobile-menu');
            const navLinks = document.querySelector('.navbar ul');
            const actions = document.querySelector('.actions');

            mobileMenu.addEventListener('click', function() {
                mobileMenu.classList.toggle('active');
                navLinks.classList.toggle('active');
                actions.classList.toggle('active');
            });

            // Close menu when clicking on a link
            document.querySelectorAll('.navbar ul li a').forEach(link => {
                link.addEventListener('click', function() {
                    mobileMenu.classList.remove('active');
                    navLinks.classList.remove('active');
                    actions.classList.remove('active');
                });
            });

            // Close menu when clicking on action buttons
            document.querySelectorAll('.actions a').forEach(action => {
                action.addEventListener('click', function() {
                    mobileMenu.classList.remove('active');
                    navLinks.classList.remove('active');
                    actions.classList.remove('active');
                });
            });
        });

        // Function to open blog post modal
        function openBlogPost(postId) {
            const modal = document.getElementById('blogModal');
            const modalContent = document.getElementById('blogModalContent');
            
            // Sample blog post content based on postId
            let content = '';
            
            if (postId === 'post1') {
                content = `
                    <h2>Revolutionary Nanotechnology in Water Purification: A Game Changer for Clean Water Access</h2>
                    
                    <p>Water scarcity affects billions of people worldwide, and traditional water purification methods often fall short in addressing the complex contaminants found in modern water sources. At EcoDrops, we've been pioneering the use of advanced nanotechnology to create more efficient, affordable, and sustainable water purification solutions.</p>
                    <p>Our latest research has yielded breakthrough results in graphene oxide membranes that can filter out contaminants at the molecular level while allowing water to pass through at unprecedented rates. This technology not only removes bacteria, viruses, and heavy metals but also addresses microplastics and pharmaceutical residues that conventional methods miss.</p>
                    <p>The implications of this technology are profound. With production costs decreasing and efficiency increasing, we're now able to deploy these systems in communities that previously had no access to clean water. Our pilot projects in three countries have shown a 99.9% reduction in waterborne diseases and a significant improvement in overall community health.</p>
                    <p>Looking ahead, we're exploring ways to make these systems even more accessible through local manufacturing initiatives and open-source designs that can be adapted to specific regional needs.</p>
                `;
            } else if (postId === 'post2') {
                content = `
                    <h2>Sustainable Water Management in Urban Environments: Lessons from Leading Smart Cities</h2>
                    
                    <p>As urban populations continue to grow, cities around the world face unprecedented challenges in managing water resources sustainably. Smart water management systems are emerging as a critical component of urban infrastructure, helping cities reduce waste, improve efficiency, and ensure reliable access to clean water for all residents.</p>
                    <p>In our recent study of 50 leading smart cities, we identified key innovations and strategies that are making a significant difference. From Singapore's NEWater program to Barcelona's intelligent irrigation systems, these approaches offer valuable insights for urban planners and water utilities worldwide.</p>
                    <p>One of the most promising developments is the integration of IoT sensors throughout water distribution networks. These sensors provide real-time data on flow rates, pressure, and water quality, allowing for rapid response to leaks or contamination events. In cities where these systems have been implemented, water loss from distribution has decreased by up to 30%.</p>
                    <p>Another critical aspect is the use of predictive analytics to forecast demand and optimize treatment processes. By analyzing weather patterns, population trends, and historical usage data, cities can better prepare for periods of high demand or potential shortage.</p>
                `;
            } else if (postId === 'post3') {
                content = `
                    <h2>Empowering Communities: The Impact of Decentralized Water Treatment Systems in Rural Areas</h2>
                   
                    <p>Access to clean water remains a significant challenge in many rural communities around the world. Centralized water infrastructure is often impractical due to geographical constraints, high costs, and maintenance challenges. At EcoDrops, we've been working on decentralized water treatment systems that can be implemented at the community level.</p>
                    <p>Our latest project in partnership with local communities in Southeast Asia has demonstrated remarkable success. By training community members to operate and maintain these systems, we've not only improved access to clean water but also created sustainable livelihoods and empowered local leadership.</p>
                    <p>The approach is simple yet effective: each community receives a modular water treatment system that can be adapted to local water conditions and community needs. The systems are designed to be easily maintained with locally available parts and materials, ensuring long-term sustainability.</p>
                    <p>Perhaps most importantly, this model fosters a sense of ownership and responsibility. When communities are directly involved in the management of their water resources, they're more likely to use the systems properly and maintain them over time. This has led to a 95% sustainability rate across our projects, compared to the industry average of 60% for externally managed systems.</p>
                `;
            } else if (postId === 'recent1') {
                content = `
                    <h2>The Future of Desalination: Innovations That Could End Water Scarcity</h2>
                   
                    <p>With over 70% of the Earth's surface covered by water, ocean water desalination represents one of the most promising solutions to global water scarcity. However, traditional desalination methods have been hampered by high energy costs and environmental concerns. Recent innovations are changing this landscape dramatically.</p>
                    <p>At EcoDrops, we've been at the forefront of developing next-generation desalination technologies that address these challenges. Our graphene-based membranes reduce energy requirements by up to 40% compared to conventional reverse osmosis systems, while our solar-powered pre-treatment systems further decrease the carbon footprint.</p>
                    <p>Perhaps most exciting is our work on biomimetic desalination, inspired by the natural processes used by mangrove trees and certain marine organisms. These systems use significantly less energy and produce minimal brine waste, addressing two of the most significant environmental concerns associated with desalination.</p>
                    <p>As these technologies continue to evolve and scale, we're moving closer to a future where clean, fresh water is accessible to all, regardless of geographic location or freshwater availability.</p>
                `;
            } else if (postId === 'recent2') {
                content = `
                    <h2>Water Conservation in Agriculture: Smart Irrigation Techniques</h2>
                    
                    <p>Agriculture accounts for approximately 70% of global freshwater use, making water conservation in farming critical to addressing overall water scarcity. Traditional irrigation methods are often inefficient, with significant water lost to evaporation, runoff, or overwatering. Smart irrigation technologies are revolutionizing this sector.</p>
                    <p>Our research at EcoDrops has focused on developing integrated systems that combine soil moisture sensors, weather data, and plant health monitoring to deliver water precisely when and where it's needed. These systems have demonstrated water savings of 30-50% while maintaining or even improving crop yields.</p>
                    <p>One of our most successful implementations is in California's Central Valley, where our smart irrigation systems have helped farmers cope with persistent drought conditions. By using real-time data and predictive analytics, farmers can optimize their irrigation schedules, reducing water use while ensuring crops receive the moisture they need at critical growth stages.</p>
                    <p>Looking ahead, we're exploring the integration of these systems with renewable energy sources and water recycling technologies to create closed-loop systems that minimize water waste and energy consumption.</p>
                `;
            } else if (postId === 'recent3') {
                content = `
                    <h2>The Hidden Cost of Bottled Water: Environmental Impact</h2>
                    
                    <p>The bottled water industry has grown exponentially over the past few decades, with global sales exceeding $300 billion annually. While convenient, this convenience comes at a significant environmental cost that is often overlooked by consumers.</p>
                    <p>Our research at EcoDrops has revealed the full extent of this impact. For every liter of bottled water produced, approximately three liters of fresh water are used in the manufacturing process. Additionally, the production of plastic bottles requires millions of barrels of oil annually, contributing significantly to carbon emissions.</p>
                    <p>The disposal of these bottles presents another major challenge. Despite increased recycling efforts, less than 30% of plastic bottles are recycled globally, with the majority ending up in landfills or, worse, in our oceans and waterways. This plastic pollution threatens marine ecosystems and enters the food chain, with potential impacts on human health.</p>
                    <p>Fortunately, alternatives are available and improving. High-quality water filtration systems, reusable bottles, and investment in public water infrastructure can significantly reduce our reliance on bottled water. At EcoDrops, we're working to make these alternatives more accessible and affordable, helping to reduce the environmental footprint of our hydration needs.</p>
                `;
            }
            
            modalContent.innerHTML = content;
            modal.style.display = 'block';
        }

        // Function to open project details modal
        function openProjectDetails() {
            const modal = document.getElementById('projectModal');
            const modalContent = document.getElementById('projectModalContent');
            
            const content = `
                <h2>AquaPure Initiative: Bringing Clean Water to Southeast Asia</h2>
                
                <p>The AquaPure Initiative is EcoDrops' flagship project for 2023, aimed at bringing sustainable water purification solutions to five rural communities in Southeast Asia. This comprehensive project combines our latest water treatment technology with community education and capacity building to create lasting change.</p>
                
                <h3>Project Overview</h3>
                <p>Launched in January 2023, the AquaPure Initiative is scheduled for completion by December 2023. The project is currently 85% complete, with four of the five target communities already benefiting from improved water access and quality.</p>
                
                <h3>Technology Implementation</h3>
                <p>Each community receives a customized water purification system based on our nanofiltration technology. These systems are designed to be low-maintenance and energy-efficient, with solar power options for areas without reliable electricity access. The systems can purify up to 5,000 liters of water per day, enough to serve communities of up to 500 people.</p>
                
                <h3>Community Impact</h3>
                <p>To date, the project has directly benefited over 2,500 people, with indirect benefits extending to more than 5,000 community members. Health outcomes have improved dramatically, with a 90% reduction in waterborne illnesses reported in communities where the systems have been operational for more than three months.</p>
                
                <h3>Education and Sustainability</h3>
                <p>A key component of the AquaPure Initiative is the training of local community members to operate and maintain the water systems. Each community has a dedicated water management team of 5-7 people who receive comprehensive training in system operation, maintenance, and water quality testing.</p>
                
                <h3>Future Plans</h3>
                <p>Building on the success of this initiative, EcoDrops plans to expand the program to an additional 10 communities in 2024. We're also exploring partnerships with local governments and NGOs to scale the approach across the region.</p>
                
                <div class="project-actions" style="margin-top: 30px;">
                    <a href="#" class="btn btn-primary" onclick="supportProject(); return false;">Support This Project</a>
                    <a href="#" class="btn btn-secondary" onclick="shareProject(); return false;">Share</a>
                </div>
            `;
            
            modalContent.innerHTML = content;
            modal.style.display = 'block';
        }

        // Function to support project
        function supportProject() {
            closeModal('projectModal');
            showNotification('Thank you for your interest in supporting the AquaPure Initiative! Our team will contact you shortly with more information.', 'success');
        }

        // Function to share project
        function shareProject() {
            showNotification('Project link copied to clipboard!', 'info');
        }

        // Function to filter by category
        function filterByCategory(category) {
            showNotification(`Filtering posts by category: ${category.replace('-', ' ')}`, 'info');
        }

        // Function to filter by tag
        function filterByTag(tag) {
            // Update active tag
            const tagLinks = document.querySelectorAll('.tags-cloud a');
            tagLinks.forEach(link => {
                link.classList.remove('active');
                if (link.textContent.toLowerCase().replace(' ', '-') === tag) {
                    link.classList.add('active');
                }
            });
            
            // Show filter results
            const filterResults = document.getElementById('tagFilterResults');
            const activeTagSpan = document.getElementById('activeTag');
            activeTagSpan.textContent = tag.replace('-', ' ');
            filterResults.classList.add('show');
            
            // Filter blog posts
            const blogPosts = document.querySelectorAll('.blog-post');
            let visibleCount = 0;
            
            blogPosts.forEach(post => {
                const postTags = post.getAttribute('data-tags');
                if (postTags && postTags.includes(tag)) {
                    post.style.display = 'block';
                    visibleCount++;
                } else {
                    post.style.display = 'none';
                }
            });
            
            showNotification(`Showing ${visibleCount} posts tagged with "${tag.replace('-', ' ')}"`, 'info');
        }

        // Function to subscribe to newsletter
        function subscribeNewsletter(event) {
            event.preventDefault();
            const email = event.target.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with email: ${email}`, 'success');
            event.target.reset();
        }

        // Function to close modal
        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Function to show notification
        function showNotification(message, type = 'success') {
            const notification = document.getElementById('notification');
            const notificationMessage = document.getElementById('notificationMessage');
            
            // Set message
            notificationMessage.textContent = message;
            
            // Set type
            notification.className = 'notification ' + type;
            
            // Set icon based on type
            const icon = notification.querySelector('i');
            if (type === 'success') {
                icon.className = 'fas fa-check-circle';
            } else if (type === 'info') {
                icon.className = 'fas fa-info-circle';
            }
            
            // Show notification
            notification.classList.add('show');
            
            // Hide after 3 seconds
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Close modal when clicking outside of it
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
            }
        }
