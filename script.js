document.addEventListener('DOMContentLoaded', () => {
    // 1. Efeito de Escrita
    const titulo = document.querySelector('.content h3');
    if (titulo) {
        const textoOriginal = titulo.innerText;
        titulo.innerText = '';
        let i = 0;
        function digitar() {
            if (i < textoOriginal.length) {
                titulo.innerHTML += textoOriginal.charAt(i);
                i++;
                setTimeout(digitar, 50);
            }
        }
        digitar();
    }

    // 2. Revelação ao Scroll (Sem bugar o layout)
    const boxes = document.querySelectorAll('.box');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    boxes.forEach(box => {
        box.style.opacity = "0";
        box.style.transform = "translateY(50px)";
        box.style.transition = "all 0.6s ease-out";
        observer.observe(box);
    });
});