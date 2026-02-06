function surprise() {
    const musique = document.getElementById("musique-damour");
    
    musique.play();
    musique.volume = 0.3;

    const message = document.getElementById("message");
    message.innerText = "Tu es la personne la plus spéciale au monde. Si chaque battement de mon coeur était une note de musique, notre chanson serait la plus belle des symphonies. Joyeuse Saint-Valentin à celle qui illumine mes jours.✨";
    


    for (let i = 0; i < 30; i++ ){
        creercoeur();
    }
}

function creercoeur() {
    const coeur = document.createElement("div");
    coeur.classList.add("heart");
    coeur.innerText = "* ❤️ 🫶 🌟";

    coeur.style.left = Math.random() * 100 + "vw";
    coeur.style.bottom = "-5vh";

    coeur.style.fontSize = Math.random() * 20 + 20 + "px";

    coeur.style.animationDuration = Math.random() * 2 + 3 + "s";

    document.body.appendChild(coeur);

    setTimeout(() => {
        coeur.remove();
    }, 5000);
}