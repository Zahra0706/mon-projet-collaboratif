console.log("Bonjour depuis l'application !");
function compterMots(texte) {
  return texte.split(" ").length;
}

console.log("Nombre de mots :", compterMots("Bonjour le monde"));