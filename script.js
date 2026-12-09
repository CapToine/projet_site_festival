const PRIX = { decouverte: 49, complet: 89, vip: 149 };
const nbInput = document.getElementById('nb');
const prixTotal = document.getElementById('prix-total');
const prixAffiche = document.getElementById('prix-affiche');

function majPrix() {
  const radio = document.querySelector('input[name="pass"]:checked');
  const nb = parseInt(nbInput.value) || 0;
  if (radio && nb > 0) {
    prixAffiche.textContent = (PRIX[radio.value] * nb) + ' €';
    prixTotal.style.display = 'flex';
  } else {
    prixTotal.style.display = 'none';
  }
}

document.querySelectorAll('input[name="pass"]').forEach(r => r.addEventListener('change', majPrix));
nbInput.addEventListener('input', majPrix);

document.getElementById('form-resa').addEventListener('submit', function(e) {
  e.preventDefault();
  if (!this.checkValidity()) { this.reportValidity(); return; }
  const c = document.getElementById('confirmation');
  c.classList.remove('d-none');
  this.reset();
  prixTotal.style.display = 'none';
  setTimeout(() => c.classList.add('d-none'), 4000);
});