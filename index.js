const express = require("express");
const cors = require("cors");

const app = express();

const corsOptions = {
  origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  optionsSuccessStatus: 200,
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

// Rota principal
app.get("/", (req, res) => {
  res.send(
    "API InspireMe está rodando! Acesse /api/quote para uma citação aleatória.",
  );
});

// Rota que retorna a citação aleatória
app.get("/api/quote", (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  res.json(randomQuote);
});

// Porta configurada para o Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
