/**
 * Création automatique du formulaire Google Forms "Évaluation de l'application web".
 * Mode d'emploi :
 *   1. Ouvrir https://script.google.com  >  Nouveau projet
 *   2. Coller ce code, puis exécuter la fonction creerFormulaire() (autoriser l'accès)
 *   3. Le lien de partage (URL_GOOGLE_FORMS) s'affiche dans le journal d'exécution.
 */
function creerFormulaire() {
  var form = FormApp.create("Évaluation de l'application web");
  form.setDescription("Merci de remplir ce formulaire d'évaluation de l'application.");
  form.setCollectEmail(false);

  var likert = ["Tout à fait en désaccord", "En désaccord", "Neutre", "D'accord", "Tout à fait d'accord"];

  function likertQuestion(titre) {
    form.addMultipleChoiceItem().setTitle(titre).setChoiceValues(likert).setRequired(true);
  }
  function texteLong(titre, requis) {
    form.addParagraphTextItem().setTitle(titre).setRequired(requis);
  }

  // ===================== SECTION 1 =====================
  form.setTitle("Évaluation de l'application web");
  form.addDateItem().setTitle("Date de l'évaluation").setRequired(true);
  form.addTextItem().setTitle("Votre nom (facultatif)").setRequired(false);
  var role = form.addMultipleChoiceItem().setTitle("Votre rôle / profession").setRequired(true);

  var pageAutre = form.addPageBreakItem().setTitle("Autre profession");
  form.addTextItem().setTitle("Autre profession").setRequired(true);

  var pageUsage = form.addPageBreakItem().setTitle("Utilisation de l'application");
  form.addMultipleChoiceItem().setTitle("Comment avez-vous accédé à l'application ?")
      .setChoiceValues(["Ordinateur", "Tablette", "Smartphone"]).setRequired(true);
  var premiere = form.addMultipleChoiceItem()
      .setTitle("Est-ce votre première utilisation de l'application ?").setRequired(true);

  var pageNb = form.addPageBreakItem().setTitle("Utilisations précédentes");
  form.addMultipleChoiceItem().setTitle("Combien de fois l'avez-vous utilisée auparavant ?")
      .setChoiceValues(["2 à 3 fois", "4 à 5 fois", "Plus de 5 fois"]).setRequired(false);

  // ===================== SECTION 2 =====================
  var pageS2 = form.addPageBreakItem().setTitle("SECTION 2 : Première impression et interface");
  likertQuestion("L'interface est attrayante et bien conçue");
  likertQuestion("L'application est facile à naviguer");
  likertQuestion("Les menus et les boutons sont clairement libellés");
  likertQuestion("L'application se charge rapidement");
  likertQuestion("L'application fonctionne bien sur mon appareil");

  // ===================== SECTION 3 =====================
  form.addPageBreakItem().setTitle("SECTION 3 : Fonctionnalités et performances");
  form.addCheckboxItem().setTitle("Quelles fonctionnalités avez-vous testées ?")
      .setChoiceValues(["Collecte (scraping) de données", "Téléchargement", "Remplissage du formulaire", "Tableau de bord des données"])
      .setRequired(true);
  likertQuestion("Les fonctionnalités répondent à mes besoins");
  likertQuestion("Les fonctionnalités sont faciles à utiliser");
  likertQuestion("Les résultats fournis sont précis");
  likertQuestion("L'application m'aide à accomplir mes tâches efficacement");
  likertQuestion("Les instructions et l'aide sont claires et utiles");

  // ===================== SECTION 4 =====================
  form.addPageBreakItem().setTitle("SECTION 4 : Problèmes rencontrés");
  var problemes = form.addMultipleChoiceItem()
      .setTitle("Avez-vous rencontré des problèmes ou des erreurs ?").setRequired(true);

  var pageDetails = form.addPageBreakItem().setTitle("Détails des problèmes");
  form.addCheckboxItem().setTitle("Quel(s) type(s) de problème(s) ?")
      .setChoiceValues(["Erreur de chargement", "Problème d'affichage", "Fonctionnalité non fonctionnelle",
                        "Perte de données", "Performance lente", "Interface confuse", "Autre"])
      .setRequired(true);
  texteLong("Veuillez décrire le(s) problème(s) en détail", false);

  // ===================== SECTION 5 =====================
  var pageS5 = form.addPageBreakItem().setTitle("SECTION 5 : Satisfaction globale");
  var noteValidation = FormApp.createTextValidation()
      .setHelpText("Entrez un entier entre 0 et 10").requireNumberBetween(0, 10).build();
  form.addTextItem().setTitle("Note globale de l'application")
      .setHelpText("Entier entre 0 et 10. Niveau de satisfaction : 9-10 Excellent, 7-8 Très bon, 5-6 Bon, 3-4 Passable, 0-2 Médiocre.")
      .setValidation(noteValidation).setRequired(true);
  form.addMultipleChoiceItem().setTitle("Recommanderiez-vous cette application ?")
      .setChoiceValues(["Oui, sans hésiter", "Oui, probablement", "Peut-être", "Probablement pas", "Non"]).setRequired(true);
  form.addMultipleChoiceItem().setTitle("Utiliseriez-vous cette application à nouveau ?")
      .setChoiceValues(["Oui, régulièrement", "Oui, occasionnellement", "Peut-être", "Probablement pas", "Non"]).setRequired(true);

  // ===================== SECTION 6 =====================
  form.addPageBreakItem().setTitle("SECTION 6 : Suggestions d'amélioration");
  texteLong("Quels sont les principaux points forts de cette application ?", true);
  texteLong("Qu'est-ce qui pourrait être amélioré ?", true);
  texteLong("Quelles fonctionnalités manquantes aimeriez-vous voir ajoutées ?", false);
  texteLong("Commentaires ou suggestions supplémentaires", false);

  form.setConfirmationMessage("Merci pour votre précieux retour ! Vos commentaires nous aideront à améliorer l'application.");

  // ===================== LOGIQUE CONDITIONNELLE =====================
  // Rôle = Autre -> page "Autre profession", sinon on saute à "Utilisation"
  var roles = ["Étudiant", "Enseignant", "Chercheur", "Analyste de données", "Développeur", "Chef de projet"];
  var choixRole = roles.map(function (r) { return role.createChoice(r, pageUsage); });
  choixRole.push(role.createChoice("Autre", pageAutre));
  role.setChoices(choixRole);

  // Première utilisation : Oui -> Section 2 ; Non -> "Utilisations précédentes"
  premiere.setChoices([premiere.createChoice("Oui", pageS2), premiere.createChoice("Non", pageNb)]);

  // Problèmes : Oui -> détails ; Non -> Section 5
  problemes.setChoices([problemes.createChoice("Oui", pageDetails), problemes.createChoice("Non", pageS5)]);

  Logger.log("URL_GOOGLE_FORMS (lien de partage) : " + form.getPublishedUrl());
  Logger.log("Édition du formulaire : " + form.getEditUrl());
}
