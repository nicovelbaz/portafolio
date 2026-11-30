//Hover en letras
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".texto-hover").forEach(elemento => {
        const walker = document.createTreeWalker(
            elemento,
            NodeFilter.SHOW_TEXT
        );

        const nodos = [];

        while (walker.nextNode()) {
            if (walker.currentNode.textContent.length > 0) {
                nodos.push(walker.currentNode);
            }
        }

        nodos.forEach(nodo => {
            const fragmento = document.createDocumentFragment();

            for (const letra of nodo.textContent) {
                if (/\s/.test(letra)) {
                    fragmento.appendChild(
                        document.createTextNode(letra)
                    );
                } else {
                    const span = document.createElement("span");
                    span.className = "letra-hover";
                    span.textContent = letra;
                    fragmento.appendChild(span);
                }
            }

            nodo.replaceWith(fragmento);
        });
    });
});

//HOver boxes


const boxes = document.querySelectorAll(".g1, .g2, .g3, .g4");

boxes.forEach(box => {
    const titulo = box.querySelector("#boxHoverTitulo");
    const texto = box.querySelector("#boxHoverTexto");

    if (!titulo || !texto) return;

    box.addEventListener("mouseenter", () => {
        texto.style.animation = "none";
        texto.style.display = "block";
        titulo.style.display = "none";

        void texto.offsetWidth;

        texto.style.animation = "aparecer 0.3s ease-in-out forwards";
    });

    box.addEventListener("mouseleave", () => {
        texto.style.animation = "none";

        void texto.offsetWidth;

        texto.style.animation = "desaparecer 0.3s ease-in-out forwards";
    });

    texto.addEventListener("animationend", event => {
        if (
            event.animationName === "desaparecer" &&
            !box.matches(":hover")
        ) {
            texto.style.display = "none";
            titulo.style.display = "block";
        }
    });
});

const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');

[...tooltipTriggerList].forEach(element => {
    new bootstrap.Tooltip(element);
});

