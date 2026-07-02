const criadordeapelido = nome => {const textoLimpo = nome.toLowerCase().replace(/\s/g, '');
const consoantes = textoLimpo.match(/[^aeiou]/g) || [];
const vulgo = (consoantes[0] || '') + (consoantes[1] || '');
vulgo.toUpperCase();}
console.log(criadordeapelido("Vinicius Junior"))