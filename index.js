const express = require ('express');
const app = express();
const calculaIMC = require('./calculadoraIMC')


app.get('/',(req, res) =>{
    let peso = req.query.peso;
    let altura = req.query.altura;

    if(calculadoraIMC.validaParemetro(req.query.peso) && calculadoraIMC.validaParemetro(req.query.altura))
    {
        let imc = calculaIMC.efetuarCalculoIMC(peso, altura);
        let status = calculaIMC.retornarStatusIMC(imc);
        let  json = {imc: imc, status: status};

        res.json(json);
    } else{
        res.status(400).json({erro:
            
        })
    }
});

app.listen(8080, () => {
    let data = new Date();
    console.log("servidor node iniciado em: " + data);
})
