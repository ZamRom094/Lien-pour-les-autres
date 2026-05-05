<script>
// Mot mystère
const mot = "AQUARIUM";
const motLength = mot.length;
const motsMystere = document.querySelectorAll("#motsMystere span");

// Fonction pour mélanger les lettres
function shuffleWord(word) {
    const arr = word.split("");
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Affiche le mot mélangé dans les spans
function displayShuffledMot() {
    let shuffled = shuffleWord(mot);
    // Si shuffle = mot original, refait un shuffle
    while(shuffled.join("") === mot){
        shuffled = shuffleWord(mot);
    }
    for (let i = 0; i < motLength; i++){
        motsMystere[i].textContent = shuffled[i];
        motsMystere[i].classList.remove("found");
    }
}

// Quand l’élève clique sur Valider
document.getElementById("validateWord").onclick = () => {
    const input = document.getElementById("finalWord").value.toUpperCase().trim();
    if(input === mot){
        document.getElementById("wordResult").textContent = "🎉 BRAVO ! Mot trouvé !";
        for(let i=0;i<motLength;i++){
            motsMystere[i].textContent = mot[i];
            motsMystere[i].classList.add("found");
        }
    } else {
        document.getElementById("wordResult").textContent = "❌ Mauvais mot, réessayez";
    }
};

// Exemple : afficher le mot mélangé au moment de la victoire
function victory() {
    document.getElementById("endScreen").classList.remove("hidden");
    document.getElementById("endTitle").textContent = "🏆 VICTOIRE !";
    document.getElementById("finalScore").textContent = "Score final : 100";
    document.getElementById("motSection").classList.remove("hidden");
    displayShuffledMot();
}
</script>