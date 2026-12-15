// prix pass
const PRIX = {
  decouverte: 49,
  complet: 89,
  vip: 149
};

const nbInput = document.getElementById('nb'); // nb => nb de billet sélect par l'utilisateur
const prixTotal = document.getElementById('prix-total');// prix-total => prix-total
const prixAffiche = document.getElementById('prix-affiche');// prix-affiche=> prix-affiché

function majPrix() {// calcule et affiche le prix total
  const passDecouverte = document.getElementById('radio-decouverte');
  const passComplet = document.getElementById('radio-complet');
  const passVIP = document.getElementById('radio-vip');

  let prixPass = 89€;

  if (passDecouverte.checked) {
    prixPass = PRIX.decouverte;
  }
  else if (passComplet.checked == true) {
    prixPass = PRIX.complet;
  }
  else if (passVIP.checked == true) {
    prixPass = PRIX.vip;
  }

  // Récupération du nombre de billets
  const nbBillets = Number(nbInput.value); //Number() => convertit txt en nb //nbInput.value => valeur de l'input

  
  if (prixPass > 0 && nbBillets > 0) {

    const total = prixPass * nbBillets;

    prixAffiche.textContent = total + ' €';

    // Affichage de la ligne du prix total
    prixTotal.style.display = 'flex';

  } else {

    // Masquage du prix total
    prixTotal.style.display = 'none';
  }
}


// Mise à jour du prix lorsque l'utilisateur sélectionne un pass
document.getElementById('radio-decouverte').addEventListener('change', majPrix);
document.getElementById('radio-complet').addEventListener('change', majPrix);
document.getElementById('radio-vip').addEventListener('change', majPrix);


// Mise à jour du prix lorsque l'utilisateur change le nombre de billets
nbInput.addEventListener('input', majPrix);


// Gestion de l'envoi du formulaire
const formulaire = document.getElementById('form-resa');

formulaire.addEventListener('submit', function(e) {

  // Empêche le rechargement de la page
  e.preventDefault();

  // Vérification des champs obligatoires
  if (formulaire.checkValidity() == false) {

    // Affichage des erreurs si les champs sont incorrects
    formulaire.reportValidity();

  } else {

    // Affichage du message de confirmation
    const confirmation = document.getElementById('confirmation');

    confirmation.classList.remove('d-none');

    // Réinitialisation du formulaire
    formulaire.reset();

    // Masquage du prix total
    prixTotal.style.display = 'none';

    // Masquage du message de confirmation après 4 secondes
    setTimeout(function() {
      confirmation.classList.add('d-none');
    }, 4000);

  }

});
