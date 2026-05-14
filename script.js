let pageActuelle = 1;
const contactsParPage=5;
const Prenom=document.getElementById("Prenom");
const nom=document.querySelector("#nom");
const tel=document.getElementById("telephone");
const Id=document.getElementById("id");
const btnAjout=document.getElementById("btn-ajout");
const liste=document.getElementsByTagName("tbody")[0];
const searchInput=document.getElementById('searchInput');
//let num=0;
let tabcontact=[];
//blur s applique a la sortit d un champ
//onblur<-sortie de champ
//onkeyup<- appui de touche du clavier
tel.addEventListener("blur",()=>verifTel());
tel.addEventListener("keyup",()=>verifTel());
nom.addEventListener("keyup",(e)=>{
    if((e.key>='a' && e.key<='z') || (e.key>='A' && e.key<='z')){
        nom.style.borderColor="grey"
    }
    else{
        nom.style.borderColor="red";
    }
    })
function verifTel(){
    //isNaN est un Boolen
    if(isNaN(tel.value)==false && tel.value.length!=9){
        tel.style.borderColor = "grey";
    }
    else{
        tel.style.borderColor = "red";
        
    }
}
btnAjout.onclick=function(){
    if(Prenom.value.trim() =="" || nom.value.trim() =="" || tel.value.trim() ==""){
        alert('tous les champs sont obligatoires');
    }
    //ajouter des elements dans le tableau
    else{
       // num++;
       let c={
            Prenom:Prenom.value.trim(),
            nom:nom.value.trim(),
            tel:tel.value.trim(),
       };
       //si le champs id est vide on est en mode ajout 
       if(id.value==""){
       tabcontact.push(c);
       }
       else{
        tabcontact[id.value]=c;
        id.value="";
        btnAjout.innerText="ajouter";
       }
       //Appelle de la fonction lister pour raffraichir le tableau html
      lister();
       
                    //  VIDER les champs
                      Prenom.value="";
                     nom.value="";
                     tel.value="";
        
    }
}
function supprimer(indice){
    if(confirm("voullez supprimer ce contact")){
    tabcontact.splice(indice,1);
    lister();   
    }
    
}
// function lister(){
    //initialisation du tableau a chaque clic pour (ajouter) sinon tous les elements precedent du tableau vont etre rajouter
//  liste.innerHTML="";
    //    tabcontact.forEach((element,index) => {
        //  liste.innerHTML+=`
                    //  <tr>
                        // <td>${index+1}</td>
                        // <td>${element.Prenom}</td>
                        // <td>${element.nom}</td>
                        // <td>${element.tel}</td>
                        // <td>
                        // <button class="btn btn-sm btn-outline-warning" onclick="modifier('${index}')">🖍️</button>
                        // <button class="btn btn-sm btn-outline-danger"onclick="supprimer('${index}')">❌</button>
                        // </td>
                    //  </tr>`;
    //    });
// }
 function lister() {
    // On vide le tableau HTML avant de le reconstruire
    // liste.innerHTML = "";
    
    // On récupère la valeur de recherche (s'il y en a une)
    // let filtre = searchInput ? searchInput.value.toLowerCase() : "";

    // tabcontact.forEach((element, index) => {
        // On vérifie si le prénom ou le nom contient le texte recherché
        // let nomComplet = (element.Prenom + " " + element.nom).toLowerCase();
        
        // if (nomComplet.includes(filtre)) {
            // liste.innerHTML += `
                // <tr>
                    // <td>${index + 1}</td>
                    // <td>${element.Prenom}</td>
                    // <td>${element.nom}</td>
                    // <td>${element.tel}</td>
                    // <td>
                        // <button class="btn btn-sm btn-outline-warning" onclick="modifier('${index}')">✏️</button>
                        // <button class="btn btn-sm btn-outline-danger" onclick="supprimer('${index}')">❌</button>
                    // </td>
                // </tr>`;
        // }
    // });
     liste.innerHTML = "";
    
    // Calcul pour la pagination
    let debut = (pageActuelle - 1) * contactsParPage;
    let fin = debut + contactsParPage;

    // On affiche seulement les 5 de la page
    let portion = tabcontact.slice(debut, fin);

    portion.forEach((element, index) => {
        let indexReel = tabcontact.indexOf(element);
        liste.innerHTML += `
            <tr>
                <td>${indexReel + 1}</td>
                <td>${element.Prenom}</td>
                <td>${element.nom}</td>
                <td>${element.tel}</td>
                <td>
                    <button class="btn btn-sm btn-outline-warning" onclick="modifier('${indexReel}')">✏️</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="supprimer('${indexReel}')">❌</button>
                </td>
            </tr>`;
    });

    // Mise à jour des boutons en bas (ceux de ton image_9.png)
    document.getElementById('pageInfo').innerText = "Page " + pageActuelle;
    const btnPrec = document.getElementById('btnPrecedent');
const btnSuiv = document.getElementById('btnSuivant');
const infoPage = document.getElementById('pageInfo');

if (btnPrec) btnPrec.disabled = (pageActuelle === 1);
if (btnSuiv) btnSuiv.disabled = (fin >= tabcontact.length);
if (infoPage) infoPage.innerText = "Page " + pageActuelle;

if (btnPrec) {
    btnPrec.disabled = (pageActuelle === 1);
}

if (btnSuiv) {
    btnSuiv.disabled = (debut + contactsParPage >= tabcontact.length);
}
    // document.getElementById('btnPrecedent').disabled = (pageActuelle === 1);
    // document.getElementById('btnSuivant').disabled = (fin >= tabcontact.length);
}

// 3. Ajoute ces fonctions à la toute fin de ton fichier script.js
function pagePrecedente() {
    if (pageActuelle > 1) {
        pageActuelle--;
        lister();
    }
}

function pageSuivante() {
    if (pageActuelle * contactsParPage < tabcontact.length) {
        pageActuelle++;
        lister();
    }
}

function modifier(indice){
    //ici on fait le remplissage du formulaire apres un clic du boutton modifier sur une ligne(indice) du tableau
    Prenom.value=tabcontact[indice].Prenom;
    nom.value=tabcontact[indice].nom;
    tel.value=tabcontact[indice].tel;
    Id.value=indice;
    btnAjout.innerText="Modifier"
}