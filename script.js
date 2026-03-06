function abrirVestidos(){
window.location.href = "vestido.html";
}

function abrirPrincipe(){
window.location.href = "principe.html";
}

function abrirAmizades(){
window.location.href = "amizades.html";
}

const noticias = [
    "O Príncipe Maxon foi visto caminhando nos jardins hoje cedo. Quem será a sortuda?",
    "Boatos dizem que três selecionadas foram mandadas para casa após o último jantar.",
    "A Rainha Amberly escolheu as flores para o próximo Baile de Máscaras. 🌹",
    "CUIDADO: O Rei Clarkson parece estar de péssimo humor após a reunião com os rebeldes.",
    "A Selecionada de Midston tropeçou no tapete real! Que situação embaraçosa...",
    "As cozinheiras do palácio estão preparando as famosas tortas de morango favoritas do Príncipe.",
    "O Jornal Oficial anuncia: O primeiro encontro oficial acontecerá neste final de semana!"
];

function novaNoticia() {
    const elemento = document.getElementById('texto-noticia');
    
    // Escolhe uma notícia aleatória que não seja a mesma de agora
    let noticiaSorteada;
    do {
        noticiaSorteada = noticias[Math.floor(Math.random() * noticias.length)];
    } while (noticiaSorteada === elemento.innerText);

    // Efeito de fade simples ao mudar
    elemento.style.opacity = 0;
    setTimeout(() => {
        elemento.innerText = noticiaSorteada;
        elemento.style.opacity = 1;
    }, 200);
}

// Inicia com uma notícia ao carregar a página
window.onload = function() {
    novaNoticia();
    // Se você já tiver outras funções no window.onload, apenas chame novaNoticia() dentro delas
};


function lerMaisSinopse() {
    const textoExtra = document.getElementById('sinopse-completa');
    const btn = document.getElementById('btn-ler-mais');

    if (textoExtra.classList.contains('escondido')) {
        textoExtra.classList.remove('escondido');
        btn.innerText = "Ver menos";
    } else {
        textoExtra.classList.add('escondido');
        btn.innerText = "Continuar Lendo...";
    }
}