
const form = document.querySelector("#pesquisa")
const input = document.querySelector("#buscador")
const info = document.querySelectorAll(".disciplina")
const limpar = document.querySelector("#limpar")

form.addEventListener("submit", function(event) {
    event.preventDefault()

    const termo = input.value.toLowerCase()

    const filtrados = Array.from(info).filter(card =>
        card.textContent.toLowerCase().includes(termo)
    )

    info.forEach(card => card.style.display = "none")
    filtrados.forEach(card => card.style.display = "block")
})

limpar.addEventListener("click", function() {
    input.value = ""
    info.forEach(card => card.style.display = "block")
})
