const contenidos = {
    poema: `Aunque el tiempo cambie muchas cosas,
    hay personas bonitas que uno nunca deja de apreciar.
    Usted fue alguien muy especial para mí,
    por su cariño, sus consejos y la manera en que siempre me trató.
    
    Y aunque la vida tomó caminos distintos,
    quiero que sepa que le guardo un cariño enorme y mucho respeto.
    Gracias por cada momento, por cada palabra buena
    y por hacerme sentir parte de su familia en algún momento.
    La quiero muchísimo y siempre voy a desearle lo mejor del mundo. 💐`,

    texto: `Aunque las cosas cambiaron y los rumbos son distintos, usted siempre va a ser una persona muy especial para mí. Le cogí un cariño muy sincero, de esos que no se olvidan fácil, porque más allá de todo, siempre me trató con respeto y de buena manera.
    
    A veces da duro alejarse de personas buenas, más cuando uno ya se había acostumbrado a molestarlas y compartir momentos jiji. La verdad, aunque me toque irme, no quisiera dejar de seguir molestándola como siempre jajaj. 🥹💘`,

    recuerdo: `Sumerced es una muy buena mamá. Siempre he visto todo lo que le ha dado a Tami y el esfuerzo tan grande que hace por ella. Y bueno… conmigo también fue excelente. 
    
    Tiene un corazón muy noble y bonito, y eso es algo que pocas personas tienen hoy en día. Sus consejos, su forma de ser y esa energía tan bonita siempre los voy a recordar con mucho cariño. ✨`,

    gracias: `Simplemente quería que supiera que la quiero mucho y que siempre voy a guardarle un aprecio muy especial. 
    
    Gracias por abrirme las puertas de su casa, por cada consejo y por haber sido una figura tan positiva en mi vida. ¡Feliz Día de la Madre! Se merece toda la felicidad del mundo mundial. 🌸`
};

function showContent(tipo) {
    const modal = document.getElementById('modal');
    const display = document.getElementById('display-text');
    display.innerText = contenidos[tipo];
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Cerrar si hace clic fuera del cuadro blanco
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target == modal) {
        closeModal();
    }
}