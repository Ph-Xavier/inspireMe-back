const express = require("express");
const cors = require("cors");

const app = express();

const corsOptions = {
  origin: [
    "https://inspire-me-front-docker.vercel.app",
    "https://fuzzy-zebra-x4gqq99wqvq39xgv-8080.app.github.dev"
  ],
  optionsSuccessStatus: 200,
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: "Content-Type,Authorization"
};

app.use(cors(corsOptions));

const quotes = [
  {
    text: "A única maneira de fazer um excelente trabalho é amar o que você faz.",
    author: "Steve Jobs",
  },
  {
    text: "O sucesso é ir de fracasso em fracasso sem perder o entusiasmo.",
    author: "Winston Churchill",
  },
  {
    text: "Não tente ser uma pessoa de sucesso. Em vez disso, seja uma pessoa de valor.",
    author: "Albert Einstein",
  },
  {
    text: "Acredite em si próprio e chegará um dia em que os outros não terão outra escolha senão acreditar com você.",
    author: "Cynthia Kersey",
  },
  {
    text: "O futuro pertence àqueles que acreditam na beleza de seus sonhos.",
    author: "Eleanor Roosevelt",
  },
  {
    text: "A jornada de mil milhas começa com um único passo.",
    author: "Lao-Tsé",
  },
  {
    text: "O que nos parece uma provação amarga pode ser uma bênção disfarçada.",
    author: "Oscar Wilde",
  },
  { text: "A persistência é o caminho do êxito.", author: "Charles Chaplin" },
  {
    text: "Você não precisa ser grande para começar, mas precisa começar para ser grande.",
    author: "Zig Ziglar",
  },
  {
    text: "Tudo o que um sonho precisa para ser realizado é de alguém que acredite que ele possa ser realizado.",
    author: "Roberto Shinyashiki",
  },
  {
    text: "A maior glória de viver não consiste em nunca cair, mas em nos levantarmos cada vez que caímos.",
    author: "Nelson Mandela",
  },
  {
    text: "Seja a mudança que você deseja ver no mundo.",
    author: "Mahatma Gandhi",
  },
  {
    text: "O único lugar onde o sucesso vem antes do trabalho é no dicionário.",
    author: "Vidal Sassoon",
  },
  {
    text: "Acredite que você pode, assim você já está no meio do caminho.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Se você traçar metas absurdamente altas e falhar, seu fracasso será muito melhor que o sucesso de todos os outros.",
    author: "James Cameron",
  },
];

// Rota base exigida
app.get('/', (req, res) => {
    res.send("API InspireMe online e operante!");
});

// Nova Rota /v1 exigida para a Parte 2
app.get('/v1', (req, res) => {
    const dataAtual = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    res.json({
        message: "Api v1 respondendo no container docker...",
        chamada_em: dataAtual,
        quote: randomQuote.text,
        author: randomQuote.author
    });
});

// Porta configurada via variável de ambiente
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});