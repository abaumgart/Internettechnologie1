/* 1. Themenkategorien */
const kategorien = [
  { id: "politik", name: "Politik", aktiv: true },
  { id: "kultur", name: "Kultur", aktiv: true },
  { id: "sport", name: "Sport", aktiv: false },
  { id: "wirtschaft", name: "Wirtschaft", aktiv: true }
];
 
/* 2. HTML-Elemente ansprechen */
const auswahl = document.getElementById("kategorie");
const formular = document.getElementById("hinweisFormular");
const meldung = document.getElementById("meldung");
const ausgabe = document.getElementById("ausgabe");
 
/* 3. Kategorien in die Auswahlliste einfügen */
for (const eintrag of kategorien) {
  if (eintrag.aktiv === true) {
    const option = document.createElement("option");
 
    option.value = eintrag.id;
    option.textContent = eintrag.name;
 
    auswahl.appendChild(option);
  }
}
 
/* 4. Auf das Absenden reagieren */
formular.addEventListener("submit", function(event) {
  event.preventDefault();
  meldung.textContent = "";
  ausgabe.textContent = "";
 
  /* 5. Eingaben auslesen */
  const kategorieId = auswahl.value;
  const vorschlag = document
    .getElementById("vorschlag")
    .value.trim();
 
  const emailFeld = document.getElementById("email");
  const email = emailFeld.value.trim();
 
  /* 6. Eingaben überprüfen */
  if (kategorieId === "") {
    meldung.textContent =
      "Bitte eine Kategorie auswählen.";
    return;
  }
 
  if (vorschlag === "") {
    meldung.textContent =
      "Bitte einen Themenvorschlag eingeben.";
    return;
  }
 
  if (email === "" || !emailFeld.checkValidity()) {
    meldung.textContent =
      "Bitte eine gültige E-Mail-Adresse eingeben.";
    return;
  }
 
  /* 7. Datensatz erzeugen */
  const hinweis = {
    kategorieId: kategorieId,
    vorschlag: vorschlag,
    email: email,
    eingang: new Date().toISOString(),
    status: "neu"
  };
 
  /* 8. JSON-Ausgabe erzeugen */
  const json = JSON.stringify(hinweis, null, 2);
  ausgabe.textContent = json;
 
  /* 9. Lokal speichern */
  const gespeicherteHinweise = JSON.parse(
    localStorage.getItem("leserhinweise") || "[]"
  );
  gespeicherteHinweise.push(hinweis);
  localStorage.setItem(
    "leserhinweise",
    JSON.stringify(gespeicherteHinweise)
  );
 
  /* 10. Rückmeldung anzeigen */
  meldung.textContent =
    "Testhinweis lokal gespeichert. " +
    "Es wurde nichts an die Redaktion gesendet.";
 
  formular.reset();
});
