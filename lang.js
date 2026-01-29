/* ==========================
   TRANSLATIONS & LANGUAGE
========================== */
const translations = {
  fr: {
    // NAVBAR
    navAccueil: 'Accueil',
    navApropos: 'À propos',
    navProjets: 'Projets',
    navCompetences: 'Compétences',
    contactButton: 'Me contacter',

    // HERO / CONTACT
    contactTitle: 'Contactez-moi',
    contactindex: 'Restons en <span class="blue-text nowrap">contact</span>',
    contactText2: 'N\'hésitez pas à me contacter pour discuter.',
    contactText: 'Intéressé par mon profil ? N\'hésitez pas à me contacter.',

    // CV
    cvTitle: 'Mon CV',
    cvText: 'Téléchargez mon curriculum vitae pour en savoir plus sur mon parcours',
    cvButton: 'Télécharger mon CV',

    // CONTACT CARDS
    availabilityTitle: '📅 Disponibilité',
    availabilityMain: 'Disponible immédiatement',
    availabilityDetail: 'Temps plein',

    emailTitle: '📬 Email',
    emailLink: 'bachirlaouami1@gmail.com',

    phoneTitle: '📞 Téléphone',
    phoneLink: '+33 6 50 34 80 53',

    locationTitle: '📍 Localisation',
    locationMain: 'Ozoir-la-Ferrière, France',
    locationDetail: 'Ouvert à la mobilité',

    githubTitle: '🛠️ Github',
    githubLink: 'Voir mon profil',

    linkedinTitle: '⛓️ LinkedIn',
    linkedinLink: 'Voir mon profil',

    // FOOTER
    footerText: '&copy; 2025 Bachir Laouami. Tous droits réservés.',

    // INDEX.HTML (si nécessaire)
    heroTitle: 'Bonjour, je suis <span class="blue-text nowrap">Bachir Laouami</span>',
    heroSubtitle: 'Étudiant en cybersécurité.',
    ctaButton1: 'Voir mes projets',
    aboutTitle: 'À propos de moi',
    aboutText1: 'Je suis <span class="blue-text nowrap">Bachir Laouami</span>, actuellement étudiant à l\'institution Saint-Aspais à Melun en Service informatique aux organisations (SIO). Mon parcours combine l\'étude du marketing avec une forte appétence pour la cybersécurité.',
    aboutText2: 'Déterminé et autonome, je suis passionné par les technologies et la protection des systèmes informatiques. En tant qu’étudiant en cybersécurité, je cherche constamment à relever de nouveaux défis pour renforcer mes compétences techniques et contribuer à des projets innovants dans le domaine de la sécurité numérique. Ma curiosité naturelle m’amène à explorer différents aspects du secteur, allant de l’analyse des vulnérabilités à la gestion des risques.',
    projectsTitle: 'Mes récents projets',
    proj1Title: 'Développement Web',
    proj1Desc: 'Conception et développement de fonctionnalités interactives.',
    proj2Title: 'Administration de serveurs',
    proj2Desc: 'Mise en place et administration de serveurs sous Windows et Linux.',
    proj3Title: 'Laboratoire virtuel',
    proj3Desc: 'Création et gestion de machines virtuelles avec VMware et VirtualBox.',
    skillsTitle: 'Mes compétences',
    skillHTMLCSS: 'HTML / CSS',
    skillPHP: 'PHP MyAdmin',
    skillKali: 'Kali Linux',
    skillVM: 'VMware / VirtualBox',
    skillOther: 'AUTRES'
  },

  en: {
    // NAVBAR
    navAccueil: 'Home',
    navApropos: 'About',
    navProjets: 'Projects',
    navCompetences: 'Skills',
    contactButton: 'Contact me',

    // HERO / CONTACT
    contactTitle: 'Contact me',
    contactindex: 'Let\'s stay in <span class="blue-text nowrap">touch</span>',
    contactText2: 'Don\'t hesitate to contact me to chat.',
    contactText: 'Interested in my profile ? Feel free to contact me.',

    // CV
    cvTitle: 'My CV',
    cvText: 'Download my CV to learn more about my background',
    cvButton: 'Download my CV',

    // CONTACT CARDS
    availabilityTitle: '📅 Availability',
    availabilityMain: 'Available immediately',
    availabilityDetail: 'Full-time',

    emailTitle: '📬 Email',
    emailLink: 'bachirlaouami1@gmail.com',

    phoneTitle: '📞 Phone',
    phoneLink: '+33 6 50 34 80 53',

    locationTitle: '📍 Location',
    locationMain: 'Ozoir-la-Ferrière, France',
    locationDetail: 'Open to mobility',

    githubTitle: '🛠️ Github',
    githubLink: 'View my profile',

    linkedinTitle: '⛓️ LinkedIn',
    linkedinLink: 'View my profile',

    // FOOTER
    footerText: '&copy; 2025 Bachir Laouami. All rights reserved.',

    // INDEX.HTML
    heroTitle: 'Hello, I am <span class="blue-text nowrap">Bachir Laouami</span>',
    heroSubtitle: 'Cybersecurity student.',
    ctaButton1: 'See my projects',
    aboutTitle: 'About Me',
    aboutText1: 'I am <span class="blue-text nowrap">Bachir Laouami</span>, currently studying at Saint-Aspais institution in Melun in IT Services for Organizations (SIO). My background combines marketing studies with a strong interest in cybersecurity.',
    aboutText2: 'Determined and autonomous, I am passionate about technology and protecting IT systems. As a cybersecurity student, I constantly seek new challenges to improve my technical skills and contribute to innovative projects in the field of digital security. My natural curiosity leads me to explore different aspects of the sector, from vulnerability analysis to risk management.',
    projectsTitle: 'My recent projects',
    proj1Title: 'Web Development',
    proj1Desc: 'Design and development of interactive features.',
    proj2Title: 'Server Administration',
    proj2Desc: 'Setup and administration of Windows and Linux servers.',
    proj3Title: 'Virtual Lab',
    proj3Desc: 'Creation and management of virtual machines with VMware and VirtualBox.',
    skillsTitle: 'My Skills',
    skillHTMLCSS: 'HTML / CSS',
    skillPHP: 'PHP MyAdmin',
    skillKali: 'Kali Linux',
    skillVM: 'VMware / VirtualBox',
    skillOther: 'OTHERS'
  }
};

/* ==========================
   TYPEWRITER FUNCTION
========================== */
function typewriterEffect(element, speed = 65) {
  if (!element) return;
  const text = element.getAttribute("data-text") || element.innerHTML;
  element.innerHTML = "";
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, speed);
    }
  }
  typeWriter();
}

/* ==========================
   SET LANGUAGE FUNCTION
========================== */
function setLanguage(lang) {
  localStorage.setItem("selectedLang", lang);

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute("data-text", translations[lang][key]);
      el.innerHTML = translations[lang][key];
    }
  });

  // Relancer le typewriter pour tous les éléments
  document.querySelectorAll(".typewriter, .typewriter-contact").forEach(el => {
    typewriterEffect(el);
  });

  // Fermer le menu langue
  const langMenu = document.getElementById("lang-menu");
  const langSelector = document.querySelector(".language-selector");
  if(langMenu && langSelector) {
    langMenu.style.display = "none";
    langSelector.classList.remove("open");
  }
}

/* ==========================
   EVENT LISTENERS
========================== */
document.addEventListener("DOMContentLoaded", () => {
  const langSelector = document.querySelector(".language-selector");
  const langBtn = document.getElementById("lang-btn");
  const langMenu = document.getElementById("lang-menu");
  const langLinks = document.querySelectorAll("#lang-menu a");

  // Bouton langue
  langBtn.addEventListener("click", e => {
    e.stopPropagation();
    if (langMenu.style.display === "block") {
      langMenu.style.display = "none";
      langSelector.classList.remove("open");
    } else {
      langMenu.style.display = "block";
      langSelector.classList.add("open");
    }
  });

  // Clic en dehors pour fermer
  document.addEventListener("click", e => {
    if (!langSelector.contains(e.target)) {
      langMenu.style.display = "none";
      langSelector.classList.remove("open");
    }
  });

  // Changement de langue
  langLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      setLanguage(link.getAttribute("data-lang"));
    });
  });

  // Appliquer la langue sauvegardée
  const savedLang = localStorage.getItem("selectedLang") || "fr";
  setLanguage(savedLang);
});



