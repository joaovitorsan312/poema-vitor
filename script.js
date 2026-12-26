
const openButton = document.getElementById("openButton");
const restartButton = document.getElementById("restartButton");

const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");
const letterScreen = document.getElementById("letterScreen");
const ending = document.getElementById("ending");

const paragraphs = document.querySelectorAll(".poem p");

// Criar partículas de luz
const particles = document.getElementById("particles");

for (let i = 0; i < 25; i++) {
    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 8 + "s";
    particle.style.animationDuration = (6 + Math.random() * 8) + "s";

    particles.appendChild(particle);
}

// Abrir a carta
openButton.addEventListener("click", () => {

    openButton.disabled = true;

    envelope.classList.add("open");

    setTimeout(() => {
        intro.classList.add("hide");
    }, 1300);

    setTimeout(() => {
        intro.style.display = "none";

        letterScreen.classList.add("show");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        startReading();

    }, 2300);

});

// Revelar os parágrafos conforme a leitura
function startReading() {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

                // Quando o último trecho aparecer,
                // liberar o encerramento.
                if (entry.target.classList.contains("last-thought")) {

                    setTimeout(() => {
                        ending.classList.add("show");
                    }, 2500);

                }

            }

        });

    }, {
        threshold: 0.15
    });

    paragraphs.forEach(paragraph => {
        observer.observe(paragraph);
    });

}

// Reiniciar a experiência
restartButton.addEventListener("click", () => {

    ending.classList.remove("show");
    letterScreen.classList.remove("show");

    paragraphs.forEach(paragraph => {
        paragraph.classList.remove("visible");
    });

    envelope.classList.remove("open");

    intro.style.display = "flex";
    intro.classList.remove("hide");

    openButton.disabled = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
