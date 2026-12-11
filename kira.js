const botao = document.querySelector("#botao");
const tema = document.querySelector("#tema");

botao.addEventListener("click", () => {

    if (tema.getAttribute("href") === "") {

        tema.setAttribute("href", "css/kira.css");
        botao.setAttribute("src", "imagens/jornal/dobra.png");

    } else {

        tema.setAttribute("href", "");
        botao.setAttribute("src", "imagens/jornal/dobrapq.png");

    }

});