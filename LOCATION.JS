
const locations = {
    "ambala-cantt": {
        name: "Ambala Cantt",
        title: "pest cantrol in ambala , Professional Pest Control Services in Ambala Cantt",
        intro: "Looking for reliable pest control services in Ambala Cantt? KP Pest Control provides top-rated pest management solutions for homes, offices, shops, and commercial spaces.",
        description: "Our pest control services in Ambala Cantt focus on rapid pest elimination using safe and effective treatment methods. Whether you are dealing with termites, cockroaches, bed bugs, mosquitoes, or rodents, our certified technicians are ready to help.",
        area: "Ambala Cantt"
    },

    "ambala-city": {
        name: "Ambala City",
        title: "Best Pest Control Services in Ambala City",
        intro: "Keep your home, shop, and workplace completely pest-free with trusted pest control services from KP Pest Control in Ambala City.",
        description: "We provide comprehensive pest control solutions for residential and commercial properties in Ambala City. We cover termites, cockroaches, rodents, mosquitoes, flies, and bed bugs with long-lasting protection.",
        area: "Ambala City"
    },

    "yamunanagar": {
        name: "Yamunanagar",
        title: "Reliable Pest Control Services in Yamunanagar",
        intro: "Need effective and affordable pest control in Yamunanagar? Get fast professional relief from unwanted insects and pests with KP Pest Control.",
        description: "Our pest control solutions in Yamunanagar are designed for homes, factories, offices, and shops. We specialize in termite treatments, herbal cockroach control, bed bug treatments, rodent trapping, and mosquito fogging.",
        area: "Yamunanagar"
    },

    "jagadhri": {
        name: "Jagadhri",
        title: "Professional Pest Control Services in Jagadhri",
        intro: "Protect your family and property in Jagadhri with safe, eco-friendly pest control treatments from KP Pest Control.",
        description: "We offer complete pest management solutions for residential colonies and commercial markets in Jagadhri. From kitchen cockroach gel treatments to wood-protecting anti-termite piping, we deliver guaranteed results.",
        area: "Jagadhri"
    },

    "karnal": {
        name: "Karnal",
        title: "Top-Rated Pest Control Services in Karnal",
        intro: "Searching for dependable pest control services in Karnal? KP Pest Control offers proven pest management for homes, restaurants, and warehouses.",
        description: "Our pest control services in Karnal cover all major pests including termites, cockroaches, mosquitoes, rodents, and bed bugs. Each treatment is tailored to your property's specific infestation level.",
        area: "Karnal"
    },

    "panipat": {
        name: "Panipat",
        title: "Trusted Pest Control Services in Panipat",
        intro: "Get professional pest management solutions for your home, textile unit, office, or commercial establishment in Panipat.",
        description: "We manage common and stubborn pest problems in Panipat with government-approved chemicals and safe methods. Our team ensures thorough eradication of bed bugs, termites, cockroaches, and rodents.",
        area: "Panipat"
    },

    "kurukshetra": {
        name: "Kurukshetra",
        title: "Expert Pest Control Services in Kurukshetra",
        intro: "Looking for quick and reliable pest control in Kurukshetra? Count on KP Pest Control for hygienic, long-lasting pest relief.",
        description: "Our pest management services in Kurukshetra are trusted by residential homeowners and commercial businesses alike. We treat termites, cockroaches, bed bugs, flies, and rats effectively and safely.",
        area: "Kurukshetra"
    },

    "rajpura": {
        name: "Rajpura",
        title: "Professional Pest Control Services in Rajpura",
        intro: "Keep your premises hygienic and pest-free with high-quality pest control services from KP Pest Control in Rajpura.",
        description: "We provide expert pest management solutions across Rajpura for cockroaches, termites, rodents, mosquitoes, and bed bugs with hassle-free booking and prompt service.",
        area: "Rajpura"
    }
};

const slug = document.body.dataset.location;
const data = locations[slug];

if (data) {
    document.title = `${data.title} | KP Pest Control`;

    document.querySelector("#page-content").innerHTML = `
        <section class="hero" style="background: linear-gradient(rgba(20, 83, 45, 0.9), rgba(20, 83, 45, 0.9)), url('home-service-banner.png') center/cover no-repeat;">
            <div class="container">
                <h1>${data.title}</h1>
                <p>${data.intro}</p>
                <div style="margin-top: 20px;">
                    <a href="tel:+919817058496" class="btn call-btn">📞 Call: +91 9817058496</a>
                    <a href="https://wa.me/919817058496?text=Hi%20KP%20Pest%20Control,%20I%20need%20service%20in%20${encodeURIComponent(data.area)}" class="btn whatsapp-btn" target="_blank" rel="noopener noreferrer">💬 WhatsApp Us</a>
                </div>
            </div>
        </section>

        <section>
            <div class="container content">
                <h2 class="section-title">Pest Control in ${data.area}</h2>
                <p>${data.description}</p>
                <p>
                    Pests cause severe damage to furniture, contaminate food, and spread harmful diseases. At <strong>KP Pest Control</strong>, we provide specialized treatment plans designed for homes, apartments, shops, factories, and corporate offices across ${data.area}.
                </p>
            </div>
        </section>

        <section class="light">
            <div class="container">
                <h2 class="section-title">Our Specialized Services in ${data.area}</h2>

                <div class="services">
                    <div class="service-card">
                        <img src="termite-on-wood.png" alt="Termite Control" style="width:100%; height:160px; object-fit:cover; border-radius:6px; margin-bottom:12px;">
                        <h3>Termite Control (दीमक रोकथाम)</h3>
                        <p>Complete pre & post construction anti-termite treatment with drill-fill-seal protection for furniture and wooden structures.</p>
                    </div>

                    <div class="service-card">
                        <img src="cockroach-treatment.png" alt="Cockroach Control" style="width:100%; height:160px; object-fit:cover; border-radius:6px; margin-bottom:12px;">
                        <h3>Cockroach Control (तिलचट्टा नियंत्रण)</h3>
                        <p>Odorless gel baiting and herbal spray treatments specially designed for kitchens, pantries, and food areas.</p>
                    </div>

                    <div class="service-card">
                        <img src="bedbug-inspection.png" alt="Bed Bug Control" style="width:100%; height:160px; object-fit:cover; border-radius:6px; margin-bottom:12px;">
                        <h3>Bed Bug Control (खटमल नियंत्रण)</h3>
                        <p>Multi-round deep heat & chemical extermination targeting mattress corners, sofas, and crevices for restful sleep.</p>
                    </div>

                    <div class="service-card">
                        <img src="fly-control-graphic.png" alt="Mosquito & Fly Control" style="width:100%; height:160px; object-fit:cover; border-radius:6px; margin-bottom:12px;">
                        <h3>Mosquito & Fly Control (मच्छर और मक्खी)</h3>
                        <p>Outdoor thermal fogging and larvicide treatments to keep dengue, malaria, and flying pests away from your property.</p>
                    </div>

                    <div class="service-card">
                        <img src="rodent-control.png" alt="Rodent Control" style="width:100%; height:160px; object-fit:cover; border-radius:6px; margin-bottom:12px;">
                        <h3>Rodent Control (चूहा रोकथाम)</h3>
                        <p>Smart bait stations, tracking glue pads, and mechanical traps to safely remove rats and mice from homes & warehouses.</p>
                    </div>

                    <div class="service-card">
                        <img src="residential-pest-control.png" alt="General Pest Control" style="width:100%; height:160px; object-fit:cover; border-radius:6px; margin-bottom:12px;">
                        <h3>General Pest Control</h3>
                        <p>All-in-one comprehensive pest inspection and maintenance plans for total peace of mind in ${data.area}.</p>
                    </div>
                </div>
            </div>
        </section>

        <section>
            <div class="container">
                <h2 class="section-title">Why Choose KP Pest Control in ${data.area}?</h2>
                <ul class="why-list" style="font-size: 16px; line-height: 1.8;">
                    <li>✔ <strong>11+ Years of Experience:</strong> Experienced and trusted pest control professionals since 2015.</li>
                    <li>✔ <strong>Safe & Certified Chemicals:</strong> Government-approved, eco-friendly chemicals safe for kids and pets.</li>
                    <li>✔ <strong>Prompt Doorstep Service:</strong> Fast same-day or scheduled inspection in ${data.area} and surrounding areas.</li>
                    <li>✔ <strong>Affordable & Transparent Pricing:</strong> No hidden costs; high quality service at pocket-friendly rates.</li>
                    <li>✔ <strong>6,000+ Happy Customers:</strong> High satisfaction rate across Haryana & Punjab.</li>
                </ul>
            </div>
        </section>

        <section class="light">
            <div class="container content">
                <h2 class="section-title">Common Pest Issues Faced in ${data.area}</h2>
                <p>
                    Due to weather shifts and monsoon seasons, moisture and pest breeding in kitchens, false ceilings, furniture, and drainage pipelines are very common across ${data.area}.
                </p>
                <p>
                    Delaying treatment allows pests like termites and bed bugs to multiply exponentially, causing severe financial loss and health risks. Call <strong>KP Pest Control</strong> today to schedule a prompt inspection!
                </p>
            </div>
        </section>

        <section>
            <div class="container">
                <h2 class="section-title">Our Service Areas</h2>
                <div class="location-links">
                    <a href="pest-control-in-ambala-cantt.html">Ambala Cantt</a>
                    <a href="pest-control-in-ambala-city.html">Ambala City</a>
                    <a href="pest-control-in-yamunanagar.html">Yamunanagar</a>
                    <a href="pest-control-in-jagadhri.html">Jagadhri</a>
                    <a href="pest-control-in-karnal.html">Karnal</a>
                    <a href="pest-control-in-panipat.html">Panipat</a>
                    <a href="pest-control-in-kurukshetra.html">Kurukshetra</a>
                    <a href="pest-control-in-rajpura.html">Rajpura</a>
                </div>
            </div>
        </section>

        <section class="cta">
            <h2>Need Pest Control Service in ${data.area}?</h2>
            <p style="font-size: 18px; margin-bottom: 20px;">Book your service or get a free quote now!</p>
            <a href="tel:+919817058496" class="btn call-btn">📞 Call +91 9817058496</a>
            <a href="https://wa.me/919817058496?text=Hello,%20I%20want%20to%20book%20pest%20control%20in%20${encodeURIComponent(data.area)}" class="btn whatsapp-btn" target="_blank" rel="noopener noreferrer">💬 WhatsApp Booking</a>
        </section>
    `;
} else {
    document.querySelector("#page-content").innerHTML =
        "<div class='container' style='padding:60px 20px; text-align:center;'><h1>Location page not found</h1><p><a href='index.html'>Return to Home</a></p></div>";
}
