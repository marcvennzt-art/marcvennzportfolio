// ---- Projects Data with Images/Videos ----
const projects = [
{ id: 1, title: "Personal Logo", category: "graphic", 
    imageIcon: "🎨", 
    // Add image URL or video URL
    mediaType: "image", // "image", "video", or "icon"
    mediaUrl: "images/projects/logo_act.png", // replace with actual image path
    // OR for local images: "images/neon-echo.jpg"
    desc: "A visual identity for a futuristic music festival.", 
    purpose: "Create immersive brand experience.", 
    tools: "Canva, Photoshop",
    process: ["Research", "Logo iterations", "Style guide"],
    animationLink: "https://drive.google.com/drive/folders/example1", 
    hasAnim: false },

{ id: 2, title: "Mindful Quote", category: "quote", 
    imageIcon: "✍️",
    mediaType: "image",
    mediaUrl: "images/projects/quotes_act.png",
    desc: "Typography-driven quote series about stillness.", 
    purpose: "Inspire digital detox & calm.", 
    tools: "Canva, Photoshop",
    process: ["Hand-lettering", "Digital tracing", "Texture overlays"],
    animationLink: "#", 
    hasAnim: false },

{ id: 3, title: "Wellness", category: "graphic", 
    imageIcon: "🌀",
    mediaType: "image", // video example
    mediaUrl: "images/projects/habits.png", // or local: "videos/floating.mp4"
    // You can also use YouTube/Vimeo embed links
    desc: "Short animated loop depicting surreal floating islands.", 
    purpose: "Experiment with motion & ambient mood.", 
    tools: "Canva, Photoshop",
    process: ["Storyboard", "Key animation", "Sound design draft"],
    animationLink: "https://drive.google.com/file/d/example_anim1/view", 
    hasAnim: false },

{ id: 4, title: "Brand Promotion", category: "graphic", 
    imageIcon: "🏷️",
    mediaType: "image",
    mediaUrl: "images/projects/grap_act.png",
    desc: "Complete rebrand for a sustainable startup.", 
    purpose: "Modern, earthy identity system.", 
    tools: "Figma, Illustrator",
    process: ["Sketch: moodboard", "Draft: color explorations", "Final: dynamic posters"],
    animationLink: "#", 
    hasAnim: false },

{ id: 5, title: "Poetry in Pixels", category: "quote", 
    imageIcon: "📖",
    mediaType: "image",
    mediaUrl: "images/projects/promotion.png",
    desc: "Minimalist quote series with organic textures.", 
    purpose: "Bring poetry to social media.", 
    tools: "Photoshop, Lightroom",
    process: ["Sketch layouts", "Type pairing", "Final renders"],
    animationLink: "#", 
    hasAnim: false },

{ id: 6, title: "Animations", category: "animation", 
    imageIcon: "🦋",
    mediaType: "video",
    mediaUrl: "images/projects/animation.mp4",
    desc: "2D morphing animation about transformation.", 
    purpose: "Visual storytelling for mental health awareness.", 
    tools: "Adobe Animation, Animate CC",
    process: ["Keyframes", "In-between", "Color grading"],
    animationLink: "https://drive.google.com/drive/folders/metamoph_anim", 
    hasAnim: true }
];

const worksGrid = document.getElementById('worksGrid');
let currentFilter = "all";

// Helper function to render card preview (thumbnail)
function renderCardPreview(proj) {
    if (proj.mediaType === "image" && proj.mediaUrl) {
        return `<img src="${proj.mediaUrl}" alt="${proj.title}" style="width:100%; height:100%; object-fit:cover;">`;
    } else if (proj.mediaType === "video" && proj.mediaUrl) {
        return `<video style="width:100%; height:100%; object-fit:cover;" muted>
                    <source src="${proj.mediaUrl}" type="video/mp4">
                </video>`;
    } else {
        return `<div style="font-size:3rem;">${proj.imageIcon}</div>`;
    }
}

function renderWorks() {
    let filtered = projects.filter(p => currentFilter === "all" ? true : p.category === currentFilter);
    worksGrid.innerHTML = "";
    filtered.forEach(proj => {
        const card = document.createElement('div');
        card.className = "project-card";
        card.setAttribute("data-id", proj.id);
        card.innerHTML = `
            <div class="card-img">
                ${renderCardPreview(proj)}
            </div>
            <div class="card-info">
                <h3>${proj.title}</h3>
                <p>${proj.category === "graphic" ? "Graphic Design" : proj.category === "quote" ? "Quote Design" : "Animation"}</p>
            </div>
        `;
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(proj.id);
        });
        worksGrid.appendChild(card);
    });
}

// Enhanced modal preview with image/video support
function renderModalMedia(proj) {
    if (proj.mediaType === "image" && proj.mediaUrl) {
        return `
            <img src="${proj.mediaUrl}" alt="${proj.title}" 
                 style="width:100%; height:auto; max-height:400px; object-fit:cover; border-radius:24px;">
            
        `;
    } else if (proj.mediaType === "video" && proj.mediaUrl) {
        return `
            <video controls style="width:100%; max-height:400px; border-radius:24px;">
                <source src="${proj.mediaUrl}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
            
        `;
    } else {
        return `
            <div style="font-size:4rem; padding: 2rem; text-align:center;">${proj.imageIcon}</div>
            <p style="margin-top:-1rem; text-align:center;">✨ preview visual ✨</p>
        `;
    }
}

// YouTube/Vimeo embed support (optional)
function renderYouTubeEmbed(url) {
    // Extract video ID for YouTube
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
    const match = url.match(youtubeRegex);
    if (match) {
        const videoId = match[1];
        return `
            <iframe width="100%" height="400" src="https://www.youtube.com/embed/${videoId}" 
                    frameborder="0" allowfullscreen style="border-radius:24px;"></iframe>
        `;
    }
    return null;
}

// open modal with dynamic content
function openModal(projectId) {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;
    
    document.getElementById('modalTitle').innerText = proj.title;
    document.getElementById('descText').innerText = proj.desc;
    document.getElementById('purposeText').innerText = proj.purpose;
    document.getElementById('toolsText').innerText = proj.tools;
    
    // large preview with image/video
    const previewDiv = document.getElementById('modalPreview');
    previewDiv.innerHTML = renderModalMedia(proj);
    
    // process steps
    const processDiv = document.getElementById('processBlock');
    if(proj.process && proj.process.length){
        processDiv.innerHTML = proj.process.map(step => `<div class="step">${step}</div>`).join('');
    } else {
        processDiv.innerHTML = `<div class="step">Sketch → Draft → Final Output (coming soon)</div>`;
    }
    
    const animLinkBtn = document.getElementById('animationLink');
    if(proj.hasAnim && proj.animationLink && proj.animationLink !== "#"){
        animLinkBtn.href = proj.animationLink;
        animLinkBtn.style.display = "inline-flex";
        animLinkBtn.style.opacity = "1";
        animLinkBtn.style.pointerEvents = "auto";
        animLinkBtn.innerHTML = '<i class="fab fa-google-drive"></i> Watch Full Animation';
    } else if(proj.category === "animation" && proj.mediaType === "video") {
        animLinkBtn.style.display = "inline-flex";
        animLinkBtn.href = "#";
        animLinkBtn.innerHTML = '<i class="fas fa-video"></i> Video Preview Above ↑';
        animLinkBtn.style.opacity = "0.7";
        animLinkBtn.style.pointerEvents = "none";
    } else {
        animLinkBtn.style.display = "none";
    }
    
    document.getElementById('projectModal').style.display = "flex";
}

// filter event listeners
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderWorks();
    });
});

// modal close
const modal = document.getElementById('projectModal');
const closeModalBtn = document.querySelector('.close-modal');
closeModalBtn.addEventListener('click', () => {
    modal.style.display = "none";
});
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = "none";
});

// initial render
renderWorks();

// Download resume alert (optional)
const resumeBtn = document.getElementById('resumeBtn');
if(resumeBtn) {
    resumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert("📄 Resume PDF would be downloaded: 'Portfolio_Resume_2025.pdf' (demo)");
    });
}

// contact form submission (non-refresh demo)
const contactForm = document.getElementById('simpleForm');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("✨ Thank you! Your message has been received (demo). I'll reach out soon.");
        contactForm.reset();
    });
}

// Intersection Observer for fade-up sections
const fadeElements = document.querySelectorAll('section, .hero');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });
fadeElements.forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
});

console.log("modern gallery ready | asymmetrical touches & process modal | Image/Video support enabled");