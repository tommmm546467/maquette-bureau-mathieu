/* Bureau Mathieu : comportements de la page (aucune bibliothèque) */
(function () {
  'use strict';
  var calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* En-tête : plein dès qu'on quitte le haut du hero */
  var entete = document.getElementById('entete');
  function majEntete() { entete.classList.toggle('est-plein', window.scrollY > 40); }
  majEntete();
  window.addEventListener('scroll', majEntete, { passive: true });

  /* Menu sur téléphone */
  var burger = entete.querySelector('.entete__burger');
  var menu = document.getElementById('menu-mobile');
  function fermerMenu() { menu.hidden = true; entete.classList.remove('est-ouvert'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Ouvrir le menu'); }
  burger.addEventListener('click', function () {
    var ouvrir = menu.hidden;
    menu.hidden = !ouvrir;
    entete.classList.toggle('est-ouvert', ouvrir);
    burger.setAttribute('aria-expanded', String(ouvrir));
    burger.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) fermerMenu(); });

  /* Hero : trois photos en fondu */
  var slides = document.querySelectorAll('.hero__slide');
  if (slides.length > 1 && !calme) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('est-active');
      i = (i + 1) % slides.length;
      slides[i].classList.add('est-active');
    }, 5500);
  }

  /* Galerie : visionneuse, photo entière */
  var cases = Array.prototype.slice.call(document.querySelectorAll('.galerie__case'));
  var vis = document.getElementById('visionneuse');
  var visImg = vis.querySelector('.visionneuse__img');
  var courant = 0, retour = null;
  function montrer(n) {
    courant = (n + cases.length) % cases.length;
    var img = cases[courant].querySelector('img');
    visImg.src = img.getAttribute('src');
    visImg.alt = img.alt;
  }
  function ouvrir(n) { retour = document.activeElement; montrer(n); vis.hidden = false; document.body.style.overflow = 'hidden'; vis.querySelector('.visionneuse__fermer').focus(); }
  function fermer() { vis.hidden = true; document.body.style.overflow = ''; if (retour) retour.focus(); }
  cases.forEach(function (c, n) { c.addEventListener('click', function () { ouvrir(n); }); });
  vis.querySelector('.visionneuse__fermer').addEventListener('click', fermer);
  vis.querySelector('.visionneuse__fleche--g').addEventListener('click', function () { montrer(courant - 1); });
  vis.querySelector('.visionneuse__fleche--d').addEventListener('click', function () { montrer(courant + 1); });
  vis.addEventListener('click', function (e) { if (e.target === vis) fermer(); });
  document.addEventListener('keydown', function (e) {
    if (vis.hidden) { if (e.key === 'Escape' && !menu.hidden) fermerMenu(); return; }
    if (e.key === 'Escape') fermer();
    if (e.key === 'ArrowLeft') montrer(courant - 1);
    if (e.key === 'ArrowRight') montrer(courant + 1);
  });

  /* Formulaire de demande d'étude (maquette : rien ne part) */
  var form = document.getElementById('formulaire');
  var erreur = document.getElementById('formulaire-erreur');
  var merci = document.getElementById('formulaire-merci');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var manquants = [];
    Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (champ) {
      var ok = champ.type === 'checkbox' ? champ.checked : champ.value.trim() !== '' && champ.checkValidity();
      champ.classList.toggle('est-invalide', !ok);
      if (!ok) manquants.push(champ);
    });
    if (manquants.length) {
      erreur.textContent = 'Il manque une information : nom, e-mail valide, type d’ouvrage, description du projet et accord.';
      erreur.hidden = false;
      manquants[0].focus();
      return;
    }
    erreur.hidden = true;
    form.hidden = true;
    merci.hidden = false;
    merci.focus();
  });
})();
