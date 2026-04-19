const axios = require('axios');

const BASE_URL = 'https://swapi.dev/api/';

async function getPeople(peopleId) {
    const response  = await axios.get(`${BASE_URL}people/${peopleId}`);
    let {name, gender, homeworld, films } = response.data;//desconstrução de objeto
    const homeworldResponse = await axios.get(homeworld);//ja vem a url pronta para fazer a requisição
    let homeworldName = homeworldResponse?.data?.name;//desconstrução do objeto para pegar somente o nome do planeta
    //quando colocamos o ? estamos tratando ele como opcional, ou seja, se ele não existir ele não vai dar erro, ele vai retornar undefined
    //let filmsTitles = [];
    //for (let film of films) {
    //    const filmResponse = axios.get(film);
    //    filmsTitles.push(filmResponse?.data?.title);
    //}

    const promises = films.map(film => axios.get(film));//preparando a chamada para depois ser executada. TRANSFORMANDO O ARRAY DE FILMES EM UM ARRAY DE PROMESSAS
    const filmsResponses = await Promise.all(promises);//esperando todas as promessas serem resolvidas
    let filmsTitles = filmsResponses.map((response) =>response?.data?.title);//pegando somente o título dos filmes  
    console.table([name,gender,homeworldName]);
    console.table(filmsTitles);

}

getPeople(1);