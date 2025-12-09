const prenoms=["ali","sara","mohamed","yassine"];

function capitalize(str){
    
      return str[0].toUpperCase()+str.slice(1);
    
}
const Cap = prenoms.map(function(p) {
    return capitalize(p);
});


Cap.forEach(p => console.log(p));