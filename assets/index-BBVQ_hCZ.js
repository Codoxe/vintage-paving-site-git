(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const e of i)if(e.type==="childList")for(const r of e.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function s(i){const e={};return i.integrity&&(e.integrity=i.integrity),i.referrerPolicy&&(e.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?e.credentials="include":i.crossOrigin==="anonymous"?e.credentials="omit":e.credentials="same-origin",e}function a(i){if(i.ep)return;i.ep=!0;const e=s(i);fetch(i.href,e)}})();function p(){return`
    <header>
      <div class="header-content">
        <div class="logo">
          <span>Vintage</span> Paving & Landscaping
        </div>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
          ☰
        </button>
        <nav id="mainNav">
          <ul>
            <li><a href="#home" class="nav-link active">Home</a></li>
            <li><a href="#services" class="nav-link">Services</a></li>
            <li><a href="#portfolio" class="nav-link">Portfolio</a></li>
            <li><a href="#about" class="nav-link">About</a></li>
            <li><a href="#contact" class="nav-link">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `}function g(){const o=document.getElementById("navToggle"),t=document.getElementById("mainNav"),s=document.querySelectorAll(".nav-link");o&&t&&o.addEventListener("click",()=>{t.classList.toggle("active")}),s.forEach(a=>{a.addEventListener("click",i=>{i.preventDefault();const e=a.getAttribute("href").substring(1),r=document.getElementById(e);if(r){const c=r.offsetTop-72;window.scrollTo({top:c,behavior:"smooth"}),s.forEach(d=>d.classList.remove("active")),a.classList.add("active"),t.classList.contains("active")&&t.classList.remove("active")}})}),window.addEventListener("scroll",()=>{let a="";document.querySelectorAll("section[id]").forEach(e=>{const r=e.offsetTop-100,n=e.clientHeight;window.pageYOffset>=r&&window.pageYOffset<r+n&&(a=e.getAttribute("id"))}),s.forEach(e=>{e.classList.remove("active"),e.getAttribute("href")===`#${a}`&&e.classList.add("active")})})}function m(){return`
    <footer>
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h4>Vintage Paving & Landscaping Ltd</h4>
            <p>Local craftsmanship you can trust. Serving Birmingham and surrounding suburbs with quality paving and landscaping services.</p>
            <div class="social-links">
              <a href="#" class="social-link" aria-label="Facebook">f</a>
              <a href="#" class="social-link" aria-label="Instagram">📷</a>
              <a href="#" class="social-link" aria-label="Twitter">🐦</a>
            </div>
          </div>
          <div class="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Paving & Driveways</a></li>
              <li><a href="#services">Garden Landscaping</a></li>
              <li><a href="#services">Patio & Paths</a></li>
              <li><a href="#services">Garden Maintenance</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Contact</h4>
            <p><strong>Phone:</strong> [Your Phone Number]</p>
            <p><strong>Email:</strong> [Your Email]</p>
            <p><strong>Service Area:</strong> Marston Green, Birmingham & Surrounds</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} Vintage Paving & Landscaping Ltd. All rights reserved. Licensed & Insured.</p>
          <p style="font-size: 0.85rem; margin-top: 0.5rem;">Professional paving and landscaping services in Birmingham. Quality workmanship guaranteed.</p>
        </div>
      </div>
    </footer>
  `}function u(){return`
    <section id="home" class="hero">
      <img
        src="https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Beautiful landscaped garden"
        class="hero-background"
      />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1>Crafting Beautiful Gardens & Durable Paving for Your Home</h1>
        <p class="hero-subtitle">Local craftsmanship — trusted, reliable, and built to last. Serving Birmingham and surrounding suburbs.</p>
        <div class="hero-buttons">
          <a href="#portfolio" class="btn btn-primary">See Our Work</a>
          <a href="#contact" class="btn btn-secondary">Request a Quote</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">Welcome</p>
          <h2>Your Trusted Birmingham Landscaping & Paving Specialists</h2>
          <p>Based in Marston Green, Birmingham, Vintage Paving & Landscaping Ltd brings together traditional craftsmanship and modern design to create stunning outdoor spaces. From elegant driveways to peaceful garden retreats, we transform your vision into reality with quality materials, skilled workmanship, and genuine care for every detail.</p>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">What We Do</p>
          <h2>Our Services</h2>
          <p>Comprehensive paving and landscaping solutions tailored to your property</p>
        </div>
        <div class="cards-grid">
          <div class="card">
            <img src="https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Modern paved driveway" class="card-image">
            <div class="card-content">
              <h3>Paving & Driveways</h3>
              <p>Transform your property entrance with expertly laid driveways using premium block paving, natural stone, or resin-bound surfaces. Durable, attractive, and built to last decades.</p>
              <a href="#services" class="btn btn-outline">Learn More</a>
            </div>
          </div>
          <div class="card">
            <img src="https://images.pexels.com/photos/1876045/pexels-photo-1876045.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden landscape design" class="card-image">
            <div class="card-content">
              <h3>Garden Landscaping</h3>
              <p>Create your dream outdoor space with bespoke garden design. From concept to completion, we craft gardens that blend beauty, functionality, and low maintenance living.</p>
              <a href="#services" class="btn btn-outline">Learn More</a>
            </div>
          </div>
          <div class="card">
            <img src="https://images.pexels.com/photos/1445416/pexels-photo-1445416.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Patio area with seating" class="card-image">
            <div class="card-content">
              <h3>Patio & Paths</h3>
              <p>Elegant patios and pathways that connect your garden beautifully. Using natural stone, porcelain, or traditional paving to create inviting outdoor entertaining areas.</p>
              <a href="#services" class="btn btn-outline">Learn More</a>
            </div>
          </div>
          <div class="card">
            <img src="https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden maintenance" class="card-image">
            <div class="card-content">
              <h3>Garden Maintenance</h3>
              <p>Keep your outdoor space looking pristine year-round with our professional maintenance services. Regular care that preserves your investment and enhances its beauty.</p>
              <a href="#services" class="btn btn-outline">Learn More</a>
            </div>
          </div>
          <div class="card">
            <img src="https://images.pexels.com/photos/2227774/pexels-photo-2227774.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden walls and features" class="card-image">
            <div class="card-content">
              <h3>Walls & Features</h3>
              <p>Add character and structure with retaining walls, raised beds, and decorative garden features. Expertly crafted in stone, brick, or modern materials.</p>
              <a href="#services" class="btn btn-outline">Learn More</a>
            </div>
          </div>
          <div class="card">
            <img src="https://images.pexels.com/photos/1183828/pexels-photo-1183828.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Artificial grass installation" class="card-image">
            <div class="card-content">
              <h3>Artificial Grass</h3>
              <p>Low-maintenance, year-round green lawns with premium artificial grass installation. Perfect for busy families and pet owners wanting a perfect lawn without the upkeep.</p>
              <a href="#services" class="btn btn-outline">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">Our Work</p>
          <h2>Featured Projects</h2>
          <p>A selection of recent landscaping and paving projects across Birmingham</p>
        </div>
        <div class="gallery-grid">
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/259620/pexels-photo-259620.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Completed driveway project">
            <div class="gallery-overlay">
              <h4>Modern Block Paving Driveway</h4>
              <p>Solihull, Birmingham</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden landscaping project">
            <div class="gallery-overlay">
              <h4>Complete Garden Transformation</h4>
              <p>Marston Green</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Patio installation">
            <div class="gallery-overlay">
              <h4>Natural Stone Patio</h4>
              <p>Sheldon, Birmingham</p>
            </div>
          </div>
        </div>
        <div style="text-align: center; margin-top: 3rem;">
          <a href="#portfolio" class="btn btn-primary">View Full Portfolio</a>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">Why Choose Us</p>
          <h2>Your Local Birmingham Experts</h2>
        </div>
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">✓</div>
            <h4>Licensed & Insured</h4>
            <p>Fully qualified professionals with comprehensive insurance coverage for your peace of mind.</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">£</div>
            <h4>Free Quotes</h4>
            <p>No-obligation, detailed quotes with transparent pricing. No hidden costs or surprises.</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">⭐</div>
            <h4>Quality Materials</h4>
            <p>We use only premium-grade materials from trusted suppliers to ensure lasting results.</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">📍</div>
            <h4>Local to Birmingham</h4>
            <p>Based in Marston Green, we're your local experts serving Birmingham and the surrounding areas.</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">💬</div>
            <h4>Customer-Focused</h4>
            <p>Clear communication, respect for your property, and commitment to your complete satisfaction.</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🛡️</div>
            <h4>Workmanship Guarantee</h4>
            <p>All work comes with our quality guarantee. We stand behind everything we do.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">Testimonials</p>
          <h2>What Our Customers Say</h2>
        </div>
        <div class="cards-grid" style="max-width: 1000px; margin: 0 auto;">
          <div class="testimonial-card">
            <p class="testimonial-text">"Absolutely thrilled with our new driveway. The team was professional, tidy, and the quality of work is outstanding. Would highly recommend to anyone in Birmingham."</p>
            <p class="testimonial-author">— Sarah M., Solihull</p>
          </div>
          <div class="testimonial-card">
            <p class="testimonial-text">"Vintage Paving transformed our tired garden into a beautiful space we actually want to spend time in. Great attention to detail and finished exactly when promised."</p>
            <p class="testimonial-author">— James T., Marston Green</p>
          </div>
          <div class="testimonial-card">
            <p class="testimonial-text">"From quote to completion, the whole experience was seamless. Our patio looks stunning and has become the focal point of our garden. Excellent value for money."</p>
            <p class="testimonial-author">— Linda & David K., Sheldon</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <h2>Ready to Transform Your Outdoor Space?</h2>
        <p style="font-size: 1.2rem; margin-bottom: 2rem;">Get in touch today for a free, no-obligation quote</p>
        <a href="#contact" class="btn btn-secondary">Request Your Free Quote</a>
      </div>
    </section>
  `}function h(){return`
    <section id="services" class="section" style="padding-top: 6rem;">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">Our Services</p>
          <h2>Professional Paving & Landscaping Services</h2>
          <p>Comprehensive outdoor solutions tailored to Birmingham properties. From initial design to final installation, we deliver excellence at every stage.</p>
        </div>

        <div class="cards-grid" style="margin-top: 3rem;">
          <div class="card">
            <img src="https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Driveway paving" class="card-image">
            <div class="card-content">
              <h3>Paving & Driveways</h3>
              <p><strong>Professional driveway installation and renovation</strong></p>
              <ul style="list-style: none; padding: 0; margin: 1rem 0;">
                <li>✓ Block paving in various patterns and colours</li>
                <li>✓ Natural stone driveways</li>
                <li>✓ Resin-bound surfaces</li>
                <li>✓ Tarmac and asphalt</li>
                <li>✓ Driveway repairs and restoration</li>
                <li>✓ Proper drainage and foundation work</li>
              </ul>
              <p>Enhance your property's kerb appeal with a beautifully crafted driveway built to withstand daily use and British weather.</p>
              <a href="#contact" class="btn btn-primary">Enquire Now</a>
            </div>
          </div>

          <div class="card">
            <img src="https://images.pexels.com/photos/1876045/pexels-photo-1876045.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden landscaping" class="card-image">
            <div class="card-content">
              <h3>Garden Design & Landscaping</h3>
              <p><strong>Complete garden transformations from concept to reality</strong></p>
              <ul style="list-style: none; padding: 0; margin: 1rem 0;">
                <li>✓ Bespoke garden design service</li>
                <li>✓ Lawn installation (turf & seeding)</li>
                <li>✓ Planting schemes</li>
                <li>✓ Raised beds and borders</li>
                <li>✓ Garden clearance and preparation</li>
                <li>✓ Fencing and screening</li>
              </ul>
              <p>Create your perfect outdoor retreat with our comprehensive landscaping services, blending aesthetics with functionality.</p>
              <a href="#contact" class="btn btn-primary">Enquire Now</a>
            </div>
          </div>

          <div class="card">
            <img src="https://images.pexels.com/photos/1445416/pexels-photo-1445416.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Patio construction" class="card-image">
            <div class="card-content">
              <h3>Patio & Paths</h3>
              <p><strong>Beautiful outdoor living spaces and connecting pathways</strong></p>
              <ul style="list-style: none; padding: 0; margin: 1rem 0;">
                <li>✓ Natural stone patios</li>
                <li>✓ Porcelain paving</li>
                <li>✓ Brick and block paving patios</li>
                <li>✓ Garden pathways and stepping stones</li>
                <li>✓ Patio extensions</li>
                <li>✓ Outdoor entertaining areas</li>
              </ul>
              <p>Expertly constructed patios that become the heart of your garden, perfect for relaxing and entertaining.</p>
              <a href="#contact" class="btn btn-primary">Enquire Now</a>
            </div>
          </div>

          <div class="card">
            <img src="https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden maintenance" class="card-image">
            <div class="card-content">
              <h3>Garden Maintenance</h3>
              <p><strong>Regular care to keep your garden looking its best</strong></p>
              <ul style="list-style: none; padding: 0; margin: 1rem 0;">
                <li>✓ Lawn mowing and edging</li>
                <li>✓ Hedge trimming and pruning</li>
                <li>✓ Weeding and mulching</li>
                <li>✓ Seasonal clean-ups</li>
                <li>✓ Pressure washing (patios, driveways)</li>
                <li>✓ One-off or regular service plans</li>
              </ul>
              <p>Maintain the beauty of your outdoor space year-round with our professional maintenance services.</p>
              <a href="#contact" class="btn btn-primary">Enquire Now</a>
            </div>
          </div>

          <div class="card">
            <img src="https://images.pexels.com/photos/2227774/pexels-photo-2227774.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden walls" class="card-image">
            <div class="card-content">
              <h3>Walls & Features</h3>
              <p><strong>Structural and decorative garden features</strong></p>
              <ul style="list-style: none; padding: 0; margin: 1rem 0;">
                <li>✓ Retaining walls</li>
                <li>✓ Garden walls and boundaries</li>
                <li>✓ Raised planting beds</li>
                <li>✓ Steps and terracing</li>
                <li>✓ Decorative stonework</li>
                <li>✓ Water features</li>
              </ul>
              <p>Add structure, character, and functionality to your garden with expertly built walls and features.</p>
              <a href="#contact" class="btn btn-primary">Enquire Now</a>
            </div>
          </div>

          <div class="card">
            <img src="https://images.pexels.com/photos/1183828/pexels-photo-1183828.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Artificial grass" class="card-image">
            <div class="card-content">
              <h3>Artificial Grass</h3>
              <p><strong>Low-maintenance, year-round perfect lawns</strong></p>
              <ul style="list-style: none; padding: 0; margin: 1rem 0;">
                <li>✓ Premium artificial grass installation</li>
                <li>✓ Pet-friendly options</li>
                <li>✓ Child-safe surfaces</li>
                <li>✓ Various pile heights and textures</li>
                <li>✓ Proper drainage systems</li>
                <li>✓ 10+ year lifespan</li>
              </ul>
              <p>Enjoy a pristine green lawn all year without mowing, watering, or muddy patches. Perfect for busy families.</p>
              <a href="#contact" class="btn btn-primary">Enquire Now</a>
            </div>
          </div>
        </div>

        <div class="section-header" style="margin-top: 4rem;">
          <h2>Our Process</h2>
          <p>From initial consultation to project completion, we make it easy</p>
        </div>

        <div class="features-grid" style="max-width: 1000px; margin: 0 auto;">
          <div class="feature-item">
            <div class="feature-icon" style="background-color: var(--color-earth);">1</div>
            <h4>Free Consultation</h4>
            <p>We visit your property to discuss your vision, assess the site, and understand your requirements.</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon" style="background-color: var(--color-earth);">2</div>
            <h4>Detailed Quote</h4>
            <p>Receive a transparent, itemised quote with no hidden costs. We explain every aspect of the work.</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon" style="background-color: var(--color-earth);">3</div>
            <h4>Professional Installation</h4>
            <p>Our skilled team completes the work to the highest standards, on time and with minimal disruption.</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon" style="background-color: var(--color-earth);">4</div>
            <h4>Final Walkthrough</h4>
            <p>We ensure you're completely satisfied with the finished result before we consider the job complete.</p>
          </div>
        </div>

        <div class="cta-section" style="margin-top: 4rem; border-radius: 8px;">
          <h2>Ready to Get Started?</h2>
          <p style="font-size: 1.1rem; margin-bottom: 2rem;">Contact us today for your free, no-obligation quote</p>
          <a href="#contact" class="btn btn-secondary">Request a Quote</a>
        </div>
      </div>
    </section>
  `}function v(){return`
    <section id="portfolio" class="section" style="padding-top: 6rem;">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">Our Work</p>
          <h2>Recent Projects</h2>
          <p>Explore our portfolio of completed paving and landscaping projects across Birmingham and surrounding areas</p>
        </div>

        <div class="gallery-grid">
          <div class="gallery-item" onclick="openModal(0)">
            <img src="./assets/driveway.jpg" alt="Modern block paving driveway">
            <div class="gallery-overlay">
              <h4>Modern Block Paving Driveway</h4>
              <p>Solihull, Birmingham</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(1)">
            <img src="/assets/pav1.jpg" alt="Complete garden transformation">
            <div class="gallery-overlay">
              <h4>Complete Garden Transformation</h4>
              <p>Marston Green</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(2)">
            <img src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Natural stone patio">
            <div class="gallery-overlay">
              <h4>Natural Stone Patio</h4>
              <p>Sheldon, Birmingham</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(3)">
            <img src="https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden landscaping with lawn">
            <div class="gallery-overlay">
              <h4>Garden Landscaping with Lawn</h4>
              <p>Yardley, Birmingham</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(4)">
            <img src="https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Resin-bound driveway">
            <div class="gallery-overlay">
              <h4>Resin-Bound Driveway</h4>
              <p>Erdington, Birmingham</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(5)">
            <img src="https://images.pexels.com/photos/1445416/pexels-photo-1445416.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Entertaining patio area">
            <div class="gallery-overlay">
              <h4>Entertaining Patio Area</h4>
              <p>Solihull</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(6)">
            <img src="https://images.pexels.com/photos/2227774/pexels-photo-2227774.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Retaining wall project">
            <div class="gallery-overlay">
              <h4>Retaining Wall & Raised Beds</h4>
              <p>Sutton Coldfield</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(7)">
            <img src="https://images.pexels.com/photos/1876045/pexels-photo-1876045.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Front garden redesign">
            <div class="gallery-overlay">
              <h4>Front Garden Redesign</h4>
              <p>Marston Green</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(8)">
            <img src="https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden maintenance">
            <div class="gallery-overlay">
              <h4>Garden Maintenance Project</h4>
              <p>Birmingham</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(9)">
            <img src="https://images.pexels.com/photos/1183828/pexels-photo-1183828.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Artificial grass installation">
            <div class="gallery-overlay">
              <h4>Artificial Grass Installation</h4>
              <p>Sheldon, Birmingham</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(10)">
            <img src="https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Garden path">
            <div class="gallery-overlay">
              <h4>Natural Stone Garden Path</h4>
              <p>Solihull</p>
            </div>
          </div>

          <div class="gallery-item" onclick="openModal(11)">
            <img src="https://images.pexels.com/photos/2101137/pexels-photo-2101137.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Patio with garden design">
            <div class="gallery-overlay">
              <h4>Patio with Integrated Garden Design</h4>
              <p>Yardley</p>
            </div>
          </div>
        </div>

        <div class="section-header" style="margin-top: 4rem;">
          <h3>Every Project Tells a Story</h3>
          <p>Each garden and driveway we create is unique, tailored to the homeowner's lifestyle, property, and vision. From initial consultation through to completion, we work closely with you to ensure the final result exceeds expectations.</p>
          <p><strong>Ready to start your project?</strong> Contact us today for a free consultation and quote.</p>
          <div style="margin-top: 2rem;">
            <a href="#contact" class="btn btn-primary">Get Your Free Quote</a>
          </div>
        </div>
      </div>
    </section>

    <div id="portfolioModal" class="modal">
      <div class="modal-content">
        <span class="modal-close" onclick="closeModal()">&times;</span>
        <img id="modalImage" src="" alt="Project image">
        <div class="modal-info">
          <h3 id="modalTitle"></h3>
          <p id="modalLocation"></p>
          <p id="modalDescription"></p>
        </div>
      </div>
    </div>
  `}function y(){const o=[{title:"Modern Block Paving Driveway",location:"Solihull, Birmingham",image:"https://images.pexels.com/photos/259620/pexels-photo-259620.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"A stunning charcoal and buff block paving driveway with decorative border. Complete excavation, proper sub-base preparation, and expert laying for a durable finish that will last for decades."},{title:"Complete Garden Transformation",location:"Marston Green",image:"https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Full garden redesign including lawn installation, planting scheme, raised beds, and feature lighting. A complete transformation from overgrown space to beautiful outdoor sanctuary."},{title:"Natural Stone Patio",location:"Sheldon, Birmingham",image:"https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Elegant Indian sandstone patio in autumn brown mix. Perfect for outdoor dining and entertaining, with proper drainage and jointing for weather resistance."},{title:"Garden Landscaping with Lawn",location:"Yardley, Birmingham",image:"https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Contemporary garden design featuring premium turf lawn, decorative borders, and low-maintenance planting. Perfect balance of aesthetic appeal and practicality."},{title:"Resin-Bound Driveway",location:"Erdington, Birmingham",image:"https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Modern resin-bound driveway in golden aggregate. Permeable surface that's SUDS compliant, durable, and low maintenance with a smooth, elegant finish."},{title:"Entertaining Patio Area",location:"Solihull",image:"https://images.pexels.com/photos/1445416/pexels-photo-1445416.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Spacious porcelain patio perfect for outdoor entertaining. Large format tiles in contemporary grey, with integrated outdoor lighting and landscaping."},{title:"Retaining Wall & Raised Beds",location:"Sutton Coldfield",image:"https://images.pexels.com/photos/2227774/pexels-photo-2227774.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Structural retaining wall and raised planting beds using natural stone. Adds dimension to the garden while solving drainage and level challenges."},{title:"Front Garden Redesign",location:"Marston Green",image:"https://images.pexels.com/photos/1876045/pexels-photo-1876045.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Complete front garden transformation with new driveway, ornamental planting, and low-maintenance design. Enhanced kerb appeal and property value."},{title:"Garden Maintenance Project",location:"Birmingham",image:"https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Regular maintenance service including hedge trimming, lawn care, weeding, and seasonal planting. Keeping this beautiful garden in pristine condition year-round."},{title:"Artificial Grass Installation",location:"Sheldon, Birmingham",image:"https://images.pexels.com/photos/1183828/pexels-photo-1183828.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Premium artificial grass installation for a low-maintenance, year-round green lawn. Perfect for busy families and pet owners."},{title:"Natural Stone Garden Path",location:"Solihull",image:"https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Elegant curved pathway using natural stone stepping stones. Connects different areas of the garden while adding visual interest."},{title:"Patio with Integrated Garden Design",location:"Yardley",image:"https://images.pexels.com/photos/2101137/pexels-photo-2101137.jpeg?auto=compress&cs=tinysrgb&w=1200",description:"Comprehensive project combining patio installation with complete garden landscaping, featuring coordinated materials and planting for a cohesive outdoor space."}];window.openModal=function(t){const s=document.getElementById("portfolioModal"),a=o[t];document.getElementById("modalImage").src=a.image,document.getElementById("modalTitle").textContent=a.title,document.getElementById("modalLocation").textContent=a.location,document.getElementById("modalDescription").textContent=a.description,s.style.display="block"},window.closeModal=function(){document.getElementById("portfolioModal").style.display="none"},window.onclick=function(t){const s=document.getElementById("portfolioModal");t.target===s&&(s.style.display="none")}}function f(){return`
    <section id="about" class="section" style="padding-top: 6rem;">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">About Us</p>
          <h2>Vintage Paving & Landscaping Ltd</h2>
          <p>Your trusted local experts in Birmingham for quality paving and landscaping</p>
        </div>

        <div style="max-width: 900px; margin: 0 auto;">
          <div style="background-color: var(--color-off-white); padding: 3rem; border-radius: 8px; margin-bottom: 3rem;">
            <h3>Our Story</h3>
            <p>Based in Marston Green, Birmingham, Vintage Paving & Landscaping Ltd has been transforming outdoor spaces across the West Midlands with dedication, skill, and an unwavering commitment to quality. We're a local, family-run business that takes genuine pride in every project we undertake.</p>

            <p>Our name reflects our values: "Vintage" represents timeless craftsmanship and traditional quality that stands the test of time. We believe in doing things properly, using proven techniques alongside modern materials and methods to deliver results that last.</p>

            <p>Whether it's a new driveway that enhances your property's kerb appeal, a beautiful patio for summer entertaining, or a complete garden transformation, we approach every project with the same care and attention to detail. We're not just contractors – we're craftsmen who genuinely care about creating outdoor spaces you'll love for years to come.</p>
          </div>

          <div style="margin: 3rem 0;">
            <h3>Where We Work</h3>
            <p>We're proud to serve Marston Green, Birmingham, and the surrounding areas including:</p>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 2rem 0;">
              <div style="background: var(--color-green-accent); color: white; padding: 1rem; border-radius: 4px; text-align: center;">Marston Green</div>
              <div style="background: var(--color-green-accent); color: white; padding: 1rem; border-radius: 4px; text-align: center;">Solihull</div>
              <div style="background: var(--color-green-accent); color: white; padding: 1rem; border-radius: 4px; text-align: center;">Sheldon</div>
              <div style="background: var(--color-green-accent); color: white; padding: 1rem; border-radius: 4px; text-align: center;">Yardley</div>
              <div style="background: var(--color-green-accent); color: white; padding: 1rem; border-radius: 4px; text-align: center;">Erdington</div>
              <div style="background: var(--color-green-accent); color: white; padding: 1rem; border-radius: 4px; text-align: center;">Sutton Coldfield</div>
            </div>
            <p style="text-align: center; margin-top: 1rem;"><em>Serving all Birmingham suburbs and surrounding areas</em></p>
          </div>

          <div style="margin: 3rem 0;">
            <h3>Our Mission & Values</h3>
            <div class="features-grid" style="margin-top: 2rem;">
              <div class="feature-item" style="background-color: var(--color-off-white); border-radius: 8px;">
                <div class="feature-icon" style="background-color: var(--color-earth);">🛠️</div>
                <h4>Quality Craftsmanship</h4>
                <p>Every project is completed to the highest standards using quality materials and time-tested techniques.</p>
              </div>
              <div class="feature-item" style="background-color: var(--color-off-white); border-radius: 8px;">
                <div class="feature-icon" style="background-color: var(--color-earth);">🤝</div>
                <h4>Customer Care</h4>
                <p>We treat your property with respect, communicate clearly, and don't consider a job done until you're completely satisfied.</p>
              </div>
              <div class="feature-item" style="background-color: var(--color-off-white); border-radius: 8px;">
                <div class="feature-icon" style="background-color: var(--color-earth);">💚</div>
                <h4>Local & Reliable</h4>
                <p>As a local business, our reputation matters. We're here for the long term, building lasting relationships with our customers.</p>
              </div>
            </div>
          </div>

          <div style="background: linear-gradient(135deg, var(--color-slate), var(--color-green-accent)); color: white; padding: 3rem; border-radius: 8px; margin: 3rem 0; text-align: center;">
            <h3 style="color: white;">What We Promise</h3>
            <div style="max-width: 700px; margin: 2rem auto;">
              <div style="margin: 1.5rem 0; text-align: left;">
                <strong style="font-size: 1.1rem;">✓ Quality Materials</strong>
                <p style="margin-top: 0.5rem;">We source premium materials from trusted suppliers. No shortcuts, no compromises.</p>
              </div>
              <div style="margin: 1.5rem 0; text-align: left;">
                <strong style="font-size: 1.1rem;">✓ Professional Finish</strong>
                <p style="margin-top: 0.5rem;">Skilled workmanship with attention to every detail, from preparation through to completion.</p>
              </div>
              <div style="margin: 1.5rem 0; text-align: left;">
                <strong style="font-size: 1.1rem;">✓ Clear Communication</strong>
                <p style="margin-top: 0.5rem;">You'll always know what's happening, when we'll be there, and what to expect.</p>
              </div>
              <div style="margin: 1.5rem 0; text-align: left;">
                <strong style="font-size: 1.1rem;">✓ Respect for Your Property</strong>
                <p style="margin-top: 0.5rem;">We keep work areas tidy, protect your property, and leave everything clean when we're done.</p>
              </div>
              <div style="margin: 1.5rem 0; text-align: left;">
                <strong style="font-size: 1.1rem;">✓ Fair, Transparent Pricing</strong>
                <p style="margin-top: 0.5rem;">Detailed quotes with no hidden costs. You'll know exactly what you're paying for.</p>
              </div>
            </div>
          </div>

          <div style="text-align: center; margin: 3rem 0;">
            <h3>Why Choose Vintage Paving & Landscaping?</h3>
            <p style="font-size: 1.1rem; max-width: 700px; margin: 1.5rem auto;">We're not the biggest landscaping company in Birmingham, and that's by design. We prefer to focus on quality over quantity, giving each project the time and attention it deserves. When you choose us, you're choosing a team that genuinely cares about creating something you'll be proud of.</p>
            <p style="font-size: 1.1rem; max-width: 700px; margin: 1.5rem auto;"><strong>We're licensed, insured, and stand behind all our work.</strong> Most importantly, we're your neighbours – local people who take pride in enhancing our community, one garden at a time.</p>
          </div>

          <div class="cta-section" style="border-radius: 8px;">
            <h2>Ready to Start Your Project?</h2>
            <p style="font-size: 1.1rem; margin-bottom: 2rem;">Let's discuss your vision and create something beautiful together</p>
            <a href="#contact" class="btn btn-secondary">Get in Touch</a>
          </div>
        </div>
      </div>
    </section>
  `}function b(){return`
    <section id="contact" class="section" style="padding-top: 6rem;">
      <div class="container">
        <div class="section-header">
          <p class="section-subtitle">Get in Touch</p>
          <h2>Request Your Free Quote</h2>
          <p>We'll respond within 24 hours with a detailed, no-obligation quote. Let's bring your outdoor vision to life.</p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr; gap: 3rem; max-width: 1000px; margin: 0 auto;">
          <div style="background-color: var(--color-off-white); padding: 2.5rem; border-radius: 8px;">
            <h3 style="margin-bottom: 1.5rem;">Send Us a Message</h3>
            <form id="contactForm">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
                <div class="form-group">
                  <label for="name">Full Name *</label>
                  <input type="text" id="name" name="name" required placeholder="John Smith">
                </div>
                <div class="form-group">
                  <label for="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" required placeholder="07XXX XXXXXX">
                </div>
              </div>

              <div class="form-group">
                <label for="email">Email Address *</label>
                <input type="email" id="email" name="email" required placeholder="john.smith@email.com">
              </div>

              <div class="form-group">
                <label for="address">Property Address / Postcode *</label>
                <input type="text" id="address" name="address" required placeholder="e.g., B37, Birmingham">
              </div>

              <div class="form-group">
                <label for="service">Service Required *</label>
                <select id="service" name="service" required>
                  <option value="">Please select a service...</option>
                  <option value="driveway">Paving & Driveways</option>
                  <option value="landscaping">Garden Landscaping</option>
                  <option value="patio">Patio & Paths</option>
                  <option value="maintenance">Garden Maintenance</option>
                  <option value="walls">Walls & Features</option>
                  <option value="artificial-grass">Artificial Grass</option>
                  <option value="other">Other / Multiple Services</option>
                </select>
              </div>

              <div class="form-group">
                <label for="message">Tell Us About Your Project *</label>
                <textarea id="message" name="message" required placeholder="Please describe what you're looking for, any specific requirements, timeframes, or questions you have. The more detail you provide, the more accurate our quote will be."></textarea>
              </div>

              <div style="margin-bottom: 1.5rem;">
                <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                  <input type="checkbox" id="consent" required>
                  <span style="font-size: 0.9rem;">I agree to be contacted regarding my enquiry *</span>
                </label>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; font-size: 1.1rem;">Send Enquiry</button>

              <p style="font-size: 0.85rem; color: var(--color-charcoal); margin-top: 1rem; text-align: center;">
                <strong>We'll respond within 24 hours</strong> with a detailed quote. All enquiries are completely free with no obligation.
              </p>
            </form>

            <div id="formMessage" style="margin-top: 1.5rem; padding: 1rem; border-radius: 4px; display: none;"></div>
          </div>

          <div>
            <h3 style="margin-bottom: 1.5rem;">Contact Information</h3>
            <div class="contact-info-grid">
              <div class="contact-info-item">
                <div class="contact-icon">📞</div>
                <h4>Phone</h4>
                <p><strong>[Your Phone Number]</strong></p>
                <p style="font-size: 0.9rem;">Mon-Fri: 8am-6pm<br>Sat: 9am-4pm</p>
              </div>

              <div class="contact-info-item">
                <div class="contact-icon">✉️</div>
                <h4>Email</h4>
                <p><strong>[Your Email Address]</strong></p>
                <p style="font-size: 0.9rem;">We'll respond within 24 hours</p>
              </div>

              <div class="contact-info-item">
                <div class="contact-icon">📍</div>
                <h4>Service Area</h4>
                <p><strong>Marston Green, Birmingham</strong></p>
                <p style="font-size: 0.9rem;">& surrounding suburbs</p>
              </div>
            </div>

            <div style="background-color: var(--color-off-white); padding: 2rem; border-radius: 8px; margin-top: 2rem;">
              <h4 style="margin-bottom: 1rem;">Service Coverage Area</h4>
              <p style="margin-bottom: 1rem;">We proudly serve the following areas:</p>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; font-size: 0.95rem;">
                <div>✓ Marston Green</div>
                <div>✓ Solihull</div>
                <div>✓ Sheldon</div>
                <div>✓ Yardley</div>
                <div>✓ Erdington</div>
                <div>✓ Sutton Coldfield</div>
                <div>✓ Birmingham City Centre</div>
                <div>✓ Surrounding suburbs</div>
              </div>
              <p style="margin-top: 1rem; font-size: 0.9rem; font-style: italic;">Not sure if we cover your area? Get in touch and we'll let you know!</p>
            </div>

            <div style="margin-top: 2rem; padding: 2rem; background: linear-gradient(135deg, var(--color-slate), var(--color-green-accent)); border-radius: 8px; color: white; text-align: center;">
              <h4 style="color: white; margin-bottom: 1rem;">Why Request a Quote?</h4>
              <div style="text-align: left; max-width: 400px; margin: 0 auto;">
                <p style="margin-bottom: 0.5rem;">✓ <strong>100% Free</strong> - No obligation quote</p>
                <p style="margin-bottom: 0.5rem;">✓ <strong>Fast Response</strong> - Within 24 hours</p>
                <p style="margin-bottom: 0.5rem;">✓ <strong>Transparent Pricing</strong> - Detailed breakdown</p>
                <p style="margin-bottom: 0.5rem;">✓ <strong>Expert Advice</strong> - Professional guidance</p>
                <p>✓ <strong>No Hidden Costs</strong> - What you see is what you pay</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function w(){const o=document.getElementById("contactForm"),t=document.getElementById("formMessage");o&&o.addEventListener("submit",async s=>{s.preventDefault(),document.getElementById("name").value,document.getElementById("email").value,document.getElementById("phone").value,document.getElementById("address").value,document.getElementById("service").value,document.getElementById("message").value,new Date().toISOString(),t.style.display="block",t.style.backgroundColor="var(--color-green-light)",t.style.color="white",t.innerHTML="<strong>✓ Thank you for your enquiry!</strong><br>We've received your message and will respond within 24 hours with a detailed quote.",o.reset(),setTimeout(()=>{t.style.display="none"},8e3)})}function l(){const o=document.querySelector("#app");if(!o){console.error("App element not found");return}o.innerHTML=`
    ${p()}
    <main>
      ${u()}
      ${h()}
      ${v()}
      ${f()}
      ${b()}
    </main>
    ${m()}
  `,g(),y(),w()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",l):l();
