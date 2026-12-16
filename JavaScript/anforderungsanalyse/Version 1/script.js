/* Themenkategorien */
const kategorien =
		[
			{id:"politik", name:"Politik", aktiv: false},
			{id:"kultur", name:"Kultur", aktiv: true},
			{id:"sport", name:"Sport", aktiv: true},
			{id:"wirtschaft", name:"Wirtschaft", aktiv: true},
			{id:"technik", name:"Technik", aktiv: true}
		];

/* HTML - Elemente ansprechen*/

const auswahl = document.getElementById("kategorie");
const formular = document.getElementById("hinweisFormular");
const meldung = document.getElementById("meldung");
const ausgabe = document.getElementById("ausgabe");
const vorschlag = document.getElementById("vorschlag")
const emailFeld = document.getElementById("email");

for (const eintrag of kategorien)
	 {
		if(eintrag.aktiv==true)
		   {
				const option=document.createElement("option");
				option.value=eintrag.id;
				option.textContent=eintrag.name;
				auswahl.appendChild(option);
	 		}
	}




