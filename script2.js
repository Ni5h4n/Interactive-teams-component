document.addEventListener("DOMContentLoaded", () => {
    // Wait for all CSS fonts to be ready before running the animation code
    document.fonts.ready.then(() => {
        initAnimations();
    });
});

function initAnimations() {
    const profileImagesContainer = document.querySelector('.profile-images');
    const profileImages = document.querySelectorAll('.profile-images img');
    const nameElements = document.querySelectorAll('.profile-names .name');
    const nameHeadings = document.querySelectorAll('.profile-names .name h1');

    nameHeadings.forEach((heading) => {
        let split = new SplitText(heading, {
            type: "chars",
        });

        split.chars.forEach((char) => {
            char.classList.add('letter');
        });
    });

    const defaultLetters = nameElements[0].querySelectorAll('.letter');
    
    // Set the initial state for all names
    gsap.set(defaultLetters, { y: "0%" }); // "The Squad" is visible
    nameElements.forEach((name, index) => {
        if (index > 0) {
            let letters = name.querySelectorAll('.letter');
            gsap.set(letters, { y: "100%" }); // Other names are hidden
        }
    });
    
    if (window.innerWidth >= 900) {
        
        // --- NEW LOGIC: Container handles "The Squad" ---
        profileImagesContainer.addEventListener("mouseenter", () => {
            gsap.to(defaultLetters, {
                y: "-110%", // Animate slightly further to ensure it's hidden
                duration: 0.75,
                stagger: { each: 0.025, from: "center" }
            });
        });

        profileImagesContainer.addEventListener("mouseleave", () => {
            gsap.to(defaultLetters, {
                y: "0%",
                duration: 0.75,
                stagger: { each: 0.025, from: "center" }
            });
        });

        // --- UPDATED LOGIC: Images ONLY handle their own name ---
        profileImages.forEach((img, index) => {
            const correspondingName = nameElements[index + 1];
            const letters = correspondingName.querySelectorAll('.letter');
            const wrapper = img.parentElement;

            img.addEventListener('mouseover', () => {
                gsap.to(wrapper, {
                    height: 200,
                    width: 200,
                    duration: 0.5,
                    ease: "power4.out"
                });
                
                // This animation ONLY shows the corresponding name
                gsap.to(letters, {
                    y: "-100%", 
                    duration: 0.75,
                    stagger: { each: 0.025, from: "center" }
                });
            });

            img.addEventListener("mouseleave", () => {
                gsap.to(wrapper, {
                    height: 100,
                    width: 100,
                    duration: 0.5,
                    ease: "power4.out"
                });

                // This animation ONLY hides the corresponding name
                gsap.to(letters, {
                    y: "100%", 
                    duration: 0.75,
                    stagger: { each: 0.025, from: "center" }
                });
            });
        });
    }
}