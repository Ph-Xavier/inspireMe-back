const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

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
