
    ScrollReveal().reveal('#content_home' , {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    })

    ScrollReveal().reveal('#content_about' , {
        origin: 'top',
        duration: 2000,
        distance: '20%'
    })

    ScrollReveal().reveal('.box-container', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    })

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let scrollY = window.scrollY;

  sections.forEach((sec) => {
    const sectionTop = sec.offsetTop - 120; 
    const sectionHeight = sec.offsetHeight;
    const sectionId = sec.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove("active"));

      const activeLink = document.querySelector(
        `.navbar a[href="#${sectionId}"]`
      );
      if (activeLink) activeLink.classList.add("active");
    }
  });
});


   