
function RolarD20() {
    MostrarResultadoDado(20);
}

function RolarD6() {
    MostrarResultadoDado(6);
}

function MostrarResultadoDado(lados) {
    const numero = Math.floor(Math.random() * lados) + 1;
    let popup = document.querySelector(".d20-popup");

    if (!popup) {
        popup = document.createElement("div");
        popup.className = "d20-popup";
        popup.setAttribute("role", "status");
        popup.setAttribute("aria-live", "polite");

        const resultado = document.createElement("span");
        resultado.className = "d20-popup-resultado";

        const fechar = document.createElement("button");
        fechar.className = "d20-popup-fechar";
        fechar.type = "button";
        fechar.setAttribute("aria-label", "Fechar resultado do dado");
        fechar.textContent = "×";
        fechar.addEventListener("click", () => popup.remove());

        popup.appendChild(resultado);
        popup.appendChild(fechar);
        document.body.appendChild(popup);
    }

    popup.querySelector(".d20-popup-resultado").textContent = `D${lados}: ${numero}`;
}