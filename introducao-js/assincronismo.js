const axios = require('axios');

async function buscarCEP(cep) {
    try {
        //let response = await fetch(`https://viacep.com.br/ws/${cep}/json/`); SEM O AXIOS
        //let endereco = await response.json();
        let response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
        //console.log('Resposta da API:', response);//retorna tudo
        console.log('Endereço:', response.data);//retorna somente os dados
    }
    catch (error) {
        console.error('Erro ao buscar o CEP:', error);
    }
}

buscarCEP('99070140');