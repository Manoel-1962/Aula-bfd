function imprimirReceita(){
    const receita= "1. Cortar o pão\n2. Fritar o ovo\n3. colocar o ovo no pão";
    console.log(receita);
    return receita;
}







// uma receita serve duas porções

function adaptarIngredientes(porcoes){
    // pão com ovo
    const qtdOvos = 2;
    const qtdPao = 1;
    const porcaoOriginal = 1;

    console.log(`receita pâo com ovo para ${porcoes} pessoas`);
    console.log( `${qtdOvos*porcoes} ovos!`);
    console.log(`${qtdPao*porcoes} pao!`);
    return `receita pâo com ovo para ${porcoes} pessoas`;
}

const receitaFinal = imprimirReceita();
const ingred = adaptarIngredientes(10);

adaptarIngredientes(15);
adaptarIngredientes(100000000);


const result = ingred + receitaFinal;

console.log(result); 

// console.log(result.replaceAll("a","u").replaceAll("e","u"));

console.log(result.replaceAll(/a|e/g, 'u'));

//string
/*const nome = "Manoel";
const introd = "Meu nome é" +nome;
const idade =63;

const frase2 = "eu tenho" + idade + "anos";
//printando string
console.log(introd);

//contrl + s pra salvar
console.log(frase2);
console.log(`meu nome é ${nome} e minha idade é ${idade}`);
*/
//console.log(result.toUpperCase());


function imprimirEscola(){

  const Escola = " 1.Escola Municipal Visconde de Sepetiba\n2 Setenta anos de história";
  return Escola; 
}

const valor = imprimirEscola();
console.log(valor);

