const produits = [ { nom: "Pomme", prix: 3 },
 { nom:"Banane", prix: 2 },
 { nom:"Kiwi", prix: 5 },
 { nom:"Mangue", prix: 8 }];

 function filtrerProduits(tableau, callback) {
    return tableau.filter(callback);
}

const selonprix = filtrerProduits(produits, function(p) {
    return p.prix < 5;
}
);

 selonprix.forEach(p => console.log(p));