
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu-principal");

document.documentElement.classList.add("js");

function closeMenu() {
    menu.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});
const form = document.querySelector("#demo-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const servico = document.querySelector("#servico").value;
    const resultado = document.querySelector("#form-result");

    resultado.textContent =
        "Você selecionou " + servico +
        ". Nenhum agendamento real foi efetuado.";
});