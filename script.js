// Attente du chargement complet du contenu du DOM
document.addEventListener("DOMContentLoaded", function () {
    
    // Sélection des éléments HTML par leur ID respectif
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    /**
     * Génère une couleur aléatoire au format hexadécimal (ex: #FF5733)
     * @returns {string} Le code couleur hexadécimal généré
     */
    function getRandomColor() {
        const lettres = "0123456789ABCDEF";
        let codeCouleur = "#";
        
        // Un code hexadécimal valide nécessite exactement 6 caractères
        for (let i = 0; i < 6; i++) {
            codeCouleur += lettres[Math.floor(Math.random() * 16)];
        }
        
        return codeCouleur;
    }

    // Ajout de l'écouteur d'événement au clic sur le bouton
    changeColorBtn.addEventListener("click", function () {
        // Génération de la couleur aléatoire
        const nouvelleCouleur = getRandomColor();
        
        // Modification de la propriété de style background-color de la boîte
        colorBox.style.backgroundColor = nouvelleCouleur;
    });
    
});
