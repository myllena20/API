function efetuarCalculoIMC(peso, altura){
    let imc = peso / (altura * altura);
    return imc.toFixed(2);

}

exports.efetuarCalculoIMC = efetuarCalculoIMC;

function retornaStatusIMC(IMC)
{
    let status;
    if(imc < 18.5)
    {
        status = 'Abaixo do peso';
    }    
    else if(imc >= 18.5 && imc < 24.9)
    {
        status = 'Peso Normal';
    }
    else if(imc >= 18.5 && imc < 30)
    {
        status = 'Acima do peso';
    }
    else
    {
        status = 'Obeso'
    }
    return status;
}
function validaParemetro(paremetro){
    if(isNaN(paremetro))
        {
            return false;
    }
    else
    {
        return true;
    }
}
exports.efetuarCalculoIMC = efetuarCalculoIMC;
exports.efetuarCalculoIMC = efetuarCalculoIMC;