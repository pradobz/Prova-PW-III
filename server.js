import express, { request, response } from "express";

const app = express();
const porta = 8000;

const santos = [
    {
        id: 1,
        nome: "São Miguel Arcanjo",
        slug: "sao-miguel-arcanjo",
        origem: "Tradição judaico-cristã",
        dataNasc: "Não aplicável",
        dataFalec: "Não aplicável",
        dataComemoracao: "09-29",
        biografia: "São Miguel Arcanjo é um dos principais anjos mencionados na Bíblia, conhecido como o líder dos exércitos celestes. Seu nome significa 'Quem como Deus?'. Ele aparece no livro do Apocalipse combatendo Satanás e seus anjos, sendo símbolo da luta do bem contra o mal.",
        virtudes: "Coragem, fidelidade a Deus, justiça, proteção contra o mal",
        padroeiro: "Policiais, soldados, paraquedistas e da Igreja Católica"
    },
    {
        id: 2,
        nome: "São Padre Pio de Pietralcina",
        slug: "sao-padre-pio-de-pietralcina",
        origem: "Itália",
        dataNasc: "25/05/1887",
        dataFalec: "23/09/1968",
        dataComemoracao: "09-23",
        biografia: "São Padre Pio foi um sacerdote capuchinho italiano conhecido por sua profunda vida de oração, direção espiritual e pelos estigmas que carregou durante grande parte de sua vida. Dedicou-se intensamente ao atendimento de fiéis, especialmente no sacramento da confissão, e fundou o hospital Casa Sollievo della Sofferenza.",
        virtudes: "Fé, humildade, obediência, caridade, perseverança",
        padroeiro: "Voluntários da defesa civil e pessoas que sofrem"
    },
    {
        id: 3,
        nome: "São Bento",
        slug: "sao-bento",
        origem: "Itália",
        dataNasc: "480",
        dataFalec: "547",
        dataComemoracao: "07-11",
        biografia: "São Bento de Núrsia foi um monge cristão, fundador da Ordem dos Beneditinos e considerado o pai do monaquismo ocidental. Criou a Regra de São Bento, baseada no equilíbrio entre oração e trabalho ('ora et labora'). Sua vida foi marcada pela busca de Deus, disciplina espiritual e combate às tentações.",
        virtudes: "Disciplina, fé, obediência, humildade, perseverança",
        padroeiro: "Europa, monges e proteção contra o mal"
    },
    {
        id: 4,
        nome: "São Francisco de Assis",
        slug: "sao-francisco-de-assis",
        origem: "Itália",
        dataNasc: "1181 ou 1182",
        dataFalec: "03/10/1226",
        dataComemoracao: "10-04",
        biografia: "São Francisco de Assis foi um jovem rico que abandonou tudo para viver na pobreza e seguir a Cristo. Fundou a Ordem dos Franciscanos e ficou conhecido por seu amor à natureza, aos animais e aos pobres. Pregava a simplicidade, a paz e a fraternidade entre todos.",
        virtudes: "Humildade, caridade, simplicidade, desapego, amor à criação",
        padroeiro: "Animais, meio ambiente e ecologia"
    },
    {
        id: 5,
        nome: "São João Batista",
        slug: "sao-joao-batista",
        origem: "Israel",
        dataNasc: "Por volta de 2 a.C.",
        dataFalec: "Por volta de 30 d.C.",
        dataComemoracao: "06-24",
        biografia: "São João Batista foi o profeta que preparou o caminho para Jesus Cristo. Pregava a conversão e batizava no rio Jordão. Foi ele quem batizou Jesus e o reconheceu como o Cordeiro de Deus. Morreu como mártir ao denunciar o pecado do rei Herodes.",
        virtudes: "Coragem, humildade, fé, obediência, verdade",
        padroeiro: "Profetas, pregadores e do povo brasileiro (junto com Nossa Senhora Aparecida)"
    },
    {
        id: 6,
        nome: "São João Evangelista",
        slug: "sao-joao-evangelista",
        origem: "Israel",
        dataNasc: "Por volta de 6 d.C.",
        dataFalec: "Por volta de 100 d.C.",
        dataComemoracao: "12-27",
        biografia: "São João Evangelista foi um dos doze apóstolos de Jesus e é tradicionalmente identificado como o 'discípulo amado'. Autor do Evangelho de João, das três cartas joaninas e do Apocalipse, destacou-se por sua profunda compreensão do amor de Deus. Foi o único apóstolo que não morreu como mártir.",
        virtudes: "Amor, fidelidade, contemplação, fé, intimidade com Deus",
        padroeiro: "Teólogos, escritores e amizades fiéis"
    },
    {
        id: 7,
        nome: "São José",
        slug: "sao-jose",
        origem: "Israel",
        dataNasc: "Data desconhecida",
        dataFalec: "Data desconhecida",
        dataComemoracao: "03-19",
        biografia: "São José foi o esposo da Virgem Maria e pai adotivo de Jesus Cristo. Homem justo e trabalhador, exerceu a missão de proteger e sustentar a Sagrada Família com humildade e obediência à vontade de Deus. É exemplo de silêncio, fé e responsabilidade.",
        virtudes: "Humildade, obediência, responsabilidade, fé, trabalho",
        padroeiro: "Trabalhadores, pais, famílias e da Igreja Católica"
    },
    {
        id: 8,
        nome: "Santa Luzia",
        slug: "santa-luzia",
        origem: "Itália",
        dataNasc: "Por volta de 283",
        dataFalec: "304",
        dataComemoracao: "12-13",
        biografia: "Santa Luzia foi uma jovem cristã de Siracusa que consagrou sua vida a Deus e recusou o casamento para permanecer fiel à sua fé. Durante as perseguições aos cristãos, foi martirizada por não renunciar a Cristo. É tradicionalmente associada à proteção dos olhos e da visão.",
        virtudes: "Fidelidade, pureza, coragem, fé, perseverança",
        padroeiro: "Cegos e pessoas com problemas de visão"
    },
    {
        id: 9,
        nome: "Santa Terezinha do Menino Jesus",
        slug: "santa-terezinha-do-menino-jesus",
        origem: "França",
        dataNasc: "02/01/1873",
        dataFalec: "30/09/1897",
        dataComemoracao: "10-01",
        biografia: "Santa Terezinha do Menino Jesus, também conhecida como Santa Teresinha de Lisieux, foi uma carmelita francesa que viveu uma vida simples e escondida, oferecendo pequenos sacrifícios com grande amor a Deus. Ficou conhecida pela 'pequena via', um caminho espiritual baseado na confiança e no amor nas pequenas coisas do dia a dia.",
        virtudes: "Humildade, simplicidade, amor, confiança em Deus, entrega",
        padroeiro: "Missões, missionários e da França"
    },
    {
        id: 10,
        nome: "Santo Expedito",
        slug: "santo-expedito",
        origem: "Império Romano",
        dataNasc: "Data desconhecida",
        dataFalec: "Por volta de 303",
        dataComemoracao: "04-19",
        biografia: "Santo Expedito foi um soldado romano que se converteu ao cristianismo e decidiu seguir a Cristo sem demora. Segundo a tradição, ao ser tentado a adiar sua conversão, rejeitou a procrastinação e escolheu agir imediatamente. Foi martirizado durante as perseguições aos cristãos.",
        virtudes: "Prontidão, fé, decisão, coragem, firmeza",
        padroeiro: "Causas urgentes e impossíveis"
    }
];

app.get("/", (request, response) => {
    response.send("<h1>API DE SANTOS CATÓLICOS RODANDO!</h1>");
});

app.get("/santos", (request, response) => {
    response.status(200).json(santos);
});

app.get("/santos/id/:id", (request, response) => {
    const id = parseInt(request.params.id);
    const santo = santos.find(s=> s.id == id);

    if(!santo) {
        return response.status(404).json({
            mensagem: "Santo não localizado!"
        });
    }

    response.status(200).json(santo);
});

app.get("/santos/slug/:slug", (request, response) => {
    const slug = request.params.slug;
    const santo = santos.find(s=> s.slug == slug);

    if(!santo) {
        return response.status(404).json({
            mensagem: "Santo não localizado!"
        });
    }

    response.status(200).json(santo);
});

app.get("/santos/dataComemoracao/:dataComemoracao", (request, response) => {
    const dataComemoracao = request.params.dataComemoracao;
    const santo = santos.filter(s=> s.dataComemoracao == dataComemoracao);

    if(!santo) {
        return response.status(404).json({
            mensagem: "Santo não localizado!"
        });
    }

    response.status(200).json(santo);
});

app.listen(porta, (request, response) => {
    console.log(`Servidor Rodando: http://127.0.0.1:${porta}`);
    //Coloca-se cráse na String para usar o "${'variável'}"
});
