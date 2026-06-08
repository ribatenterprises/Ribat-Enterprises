//  document.addEventListener('contextmenu',e=>e.preventDefault());
// document.addEventListener('keydown',e=>{if(e.ctrlKey&&(e.key==='u'||e.key==='s'||e.key==='i'))e.preventDefault()});
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navContainer = document.querySelector('.nav-container');
const whatsApp = document.querySelector('.ht_ctc_padding');
const contactButton=document.querySelector('.cta-button');
const inputBtn=document.querySelector('#inptBtn');
const whyRibatPopOut=document.querySelector('.popout')
const subProjectsBtn=document.querySelectorAll('.subprojectsclick');
// const emiMapImage=document.querySelector('.map-img');    


// Create close button
const closeBtn = document.createElement('div');
closeBtn.className = 'close-btn';
closeBtn.innerHTML = '&times;';
navLinks.insertBefore(closeBtn, navLinks.firstChild);

// Toggle menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu with close button
closeBtn.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});
// Create whatsApp clicking function 
function whatsappnum() {
    window.open('https://wa.me/923330505165', '_blank');
}
whatsApp.addEventListener('click', whatsappnum)

// Create Contact link function 
function contactLink() {
  window.open('contact.html','_blank');
}
contactButton.addEventListener('click', contactLink);

// Add events in Subprojects
function togglePopup(popupId) {
    const popupContent = document.getElementById(popupId);
    const popupOverlay = document.getElementById('popupOverlay');
    
    // Create or get the center popup container
    let popupCenter = document.getElementById('popupCenter');
    if (!popupCenter) {
        popupCenter = document.createElement('div');
        popupCenter.id = 'popupCenter';
        popupCenter.className = 'popup-center';
        
        // Add close button
        const closeBtn = document.createElement('button');
        closeBtn.className = 'popup-close';
        closeBtn.innerHTML = '×';
        closeBtn.onclick = closePopup;
        popupCenter.appendChild(closeBtn);
        
        document.body.appendChild(popupCenter);
    }
    
    // Set the content and show the popup
    const contentDiv = document.createElement('div');
    contentDiv.innerHTML = popupContent.innerHTML;
    
    // Clear previous content and add new content
    const existingContent = popupCenter.querySelector('.popup-content-inner');
    if (existingContent) {
        existingContent.remove();
    }
    
    contentDiv.className = 'popup-content-inner';
    popupCenter.appendChild(contentDiv);
    
    // Show popup and overlay
    popupCenter.style.display = 'block';
    popupOverlay.style.display = 'block';
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    function closePopup() {
        const popupCenter = document.getElementById('popupCenter');
        const popupOverlay = document.getElementById('popupOverlay');
        
        if (popupCenter) {
            popupCenter.style.display = 'none';
        }
        if (popupOverlay) {
            popupOverlay.style.display = 'none';
        }
        
        // Restore body scroll
        document.body.style.overflow = 'auto';
    }
    // Close popup when pressing Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closePopup();
        }
    });
}



function navigateTo(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));

            // Show the selected page
            document.getElementById(pageId).classList.add('active');

            // Scroll to top smoothly
            window.scrollTo({ top: 0, behavior: 'smooth' });
}


function navigateTo(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));

            // Show the selected page
            document.getElementById(pageId).classList.add('active');

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
}



function openPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}