window.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".carousel-wrapper").forEach(wrapper => {
        const carousel = wrapper.querySelector(".carousel");
        const prevBtn = wrapper.querySelector(".carousel-prev");
        const nextBtn = wrapper.querySelector(".carousel-next");

        const slides = carousel.children;
        const totalSlides = slides.length;

        let currentIndex = 0;
        let autoSlide;

        function goToSlide(index) {
            currentIndex = (index + totalSlides) % totalSlides;

            carousel.scrollTo({
                left: carousel.clientWidth * currentIndex,
                behavior: "smooth"
            });
        }

        function nextSlide() {
            goToSlide(currentIndex + 1);
        }

        function prevSlide() {
            goToSlide(currentIndex - 1);
        }

        function resetTimer() {
            clearInterval(autoSlide);

            autoSlide = setInterval(() => {
                nextSlide();
            }, 2000);
        }

        nextBtn?.addEventListener("click", () => {
            nextSlide();
            resetTimer();
        });

        prevBtn?.addEventListener("click", () => {
            prevSlide();
            resetTimer();
        });

        carousel.addEventListener("scroll", () => {
            currentIndex = Math.round(
                carousel.scrollLeft / carousel.clientWidth
            );
        });

        resetTimer();
    });
})
