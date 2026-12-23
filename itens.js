// Para mudar a lista, edite só este arquivo.
// fotos: arquivos da pasta /fotos | como: dicas de escolha | falta: o que fazer se não tiver
const SETORES = [
  { nome: "Frutas e verduras", cor: "#2f6b3c", capa: "cebola", onde: "Quase sempre logo na entrada. Pegue um saquinho plástico para cada item e pese na balança do setor, se houver. Se não houver, pesam no caixa.", itens: [
    { id: "batata", nome: "Batata", qtd: "7 batatas médias", tam: "Do tamanho de um punho fechado. Dá mais ou menos 1,2 kg.", fotos: ["batata"],
      como: ["Firme ao apertar e com a casca lisa.", "Não leve se tiver partes verdes, brotos ou furos.", "É a batata comum (inglesa), não a batata-doce."],
      falta: "Só tem pequena? Leve 10 a 12. Só tem grande? Leve 5. Se só tiver em saco fechado, leve o de 1 kg ou 1,5 kg." },
    { id: "cebola", nome: "Cebola", qtd: "5 cebolas médias", tam: "Um pouco menores que um punho. Dá mais ou menos 800 g.", fotos: ["cebola"],
      como: ["Casca seca, dourada e fazendo barulhinho de papel.", "Aperte perto do cabinho: tem que estar dura.", "Não leve se estiver mole, úmida ou brotando."],
      falta: "Só tem pequena? Leve 7 ou 8. Só tem grande? Leve 3 ou 4. Se não tiver a amarela, a roxa serve." },
    { id: "alho", nome: "Alho", qtd: "4 cabeças", tam: "Cabeça é o alho inteiro, com vários dentes dentro. Dá uns 200 g.", fotos: ["alho"],
      como: ["Cabeça firme, pesada e fechada.", "Não leve se os dentes estiverem murchos ou com broto verde.", "Cuidado: são 4 cabeças inteiras, não 4 dentes."],
      falta: "Só tem em redinha ou caixinha? Leve uma de 200 g. Se as cabeças forem muito pequenas, leve 6." },
    { id: "pimenta", nome: "Pimenta dedo-de-moça", qtd: "10 pimentas", tam: "Vermelha e comprida, do tamanho de um dedo. Dá uns 100 g.", fotos: ["pimenta"],
      como: ["Vermelha, lisa e brilhante, com o cabinho verde.", "Não leve se estiver enrugada ou com manchas moles.", "Às vezes fica em bandejinha, perto das ervas.", "Não passe a mão nos olhos depois de pegar."],
      falta: "Só tem em bandeja? Junte até dar umas 10 pimentas. Não troque por malagueta (a pequenininha), que arde muito mais. Se não tiver, pergunte antes de trocar." },
    { id: "alecrim", nome: "Alecrim fresco", qtd: "2 maços", tam: "Maço é um punhado de ramos amarrado ou numa embalagem.", fotos: ["alecrim"],
      como: ["Folhas fininhas e duras, parecidas com um pinheirinho.", "Bem verde e com cheiro forte.", "Não leve se estiver preto, amarelo ou soltando as folhas.", "As ervas costumam ficar na parte refrigerada, perto das alfaces."],
      falta: "Se as embalagens forem pequenas (uns 20 g), leve 3. Se não tiver fresco, leve 1 pacotinho de alecrim seco, no corredor de temperos." },
    { id: "tomilho", nome: "Tomilho-limão fresco", qtd: "1 maço", tam: "Um punhado de raminhos ou 1 embalagem.", fotos: ["tomilho"],
      como: ["Raminhos finos com folhas bem miudinhas.", "Esfregue uma folha: tem cheiro de limão.", "Não leve se estiver murcho ou escuro."],
      falta: "É o mais difícil de achar. Se não tiver, leve o tomilho comum e 1 limão siciliano (o amarelo). Se nem o comum tiver fresco, leve o seco." },
    { id: "salvia", nome: "Sálvia fresca", qtd: "1 maço", tam: "Um punhado de folhas ou 1 embalagem.", fotos: ["salvia"],
      como: ["Folhas compridas, verde-acinzentadas e aveludadas, parecem um veludinho.", "Não leve se tiver manchas pretas ou estiver murcha."],
      falta: "Se não tiver fresca, leve 1 pacotinho de sálvia seca, no corredor de temperos." }
  ]},
  { nome: "Temperos secos", cor: "#a8431f", capa: "canela", onde: "Corredor de mercearia. Procure um painel cheio de saquinhos pendurados.", itens: [
    { id: "louro", nome: "Folhas de louro", qtd: "4 ramos", tam: "Na forma seca, 2 pacotinhos de 4 g bastam.", fotos: ["louro1", "louro0"],
      como: ["Pegue as folhas inteiras, não o louro em pó.", "Se você viu louro fresco em ramos junto das ervas, pode levar 4 ramos dele e pular este."],
      falta: "Se o pacote for maior (8 g ou 10 g), 1 só já basta. A marca não importa." },
    { id: "cravo", nome: "Cravo-da-índia", qtd: "20 cravinhos", tam: "O menor pacotinho já tem bem mais que 20. Leve 1.", fotos: ["cravo1", "cravo0"],
      como: ["Parecem preguinhos marrons.", "Pegue o cravo inteiro, não em pó."],
      falta: "Qualquer tamanho ou marca serve. Prefira o menor pacote." },
    { id: "canela", nome: "Canela em rama (em pau)", qtd: "3 ramas", tam: "Rama é o canudinho de casca. Leve 1 pacotinho e veja se tem pelo menos 3 canudos.", fotos: ["canela"],
      como: ["Procure “canela em rama”, “em pau” ou “em casca”.", "Não é a canela em pó."],
      falta: "Se vier em canudos pequenos ou quebrados, leve 2 pacotinhos." }
  ]},
  { nome: "Mercearia", cor: "#8a5a00", capa: "acucar1", onde: "Corredores do meio, com pacotes, garrafas e latas. Leia as placas penduradas no teto.", itens: [
    { id: "vinagre", nome: "Vinagre de vinho branco", qtd: "1 garrafa", tam: "500 ml ou 750 ml. Fica perto do azeite e do óleo.", fotos: ["vinagre0"],
      como: ["O rótulo tem que dizer “vinho branco”.", "Não pegue o de álcool, o de maçã, nem o de vinho tinto (escuro)."],
      falta: "Qualquer tamanho serve. Se não tiver de vinho branco, leve o de maçã." },
    { id: "farinha", nome: "Farinha torrada", qtd: "1 pacote", tam: "500 g. É a farinha de mandioca torrada, a de fazer farofa.", fotos: ["farinha10", "farinha8"],
      como: ["Tem que estar escrito “farinha de mandioca” e “torrada”.", "Não pegue farinha de trigo nem farofa já temperada.", "Farinha de rosca é outra coisa: é feita de pão."],
      falta: "Só tem de 1 kg? Pode levar. Se não tiver a torrada, pergunte antes de trocar." },
    { id: "acucar", nome: "Açúcar branco", qtd: "1 pacote", tam: "1 kg.", fotos: ["acucar1", "acucar5"],
      como: ["Procure “refinado” no pacote.", "Aperte: tem que estar soltinho, sem pedras.", "Não pegue açúcar mascavo, demerara nem de confeiteiro."],
      falta: "Se não tiver refinado, leve o cristal branco. Se só tiver pacote de 500 g, leve 2." },
    { id: "maizena", nome: "Maizena (amido de milho)", qtd: "1 caixa pequena", tam: "200 g, a menor caixa. A receita só usa uma colher.", fotos: ["maizena3", "maizena0"],
      como: ["Caixa amarela, perto das farinhas e do fermento.", "Outra marca serve se estiver escrito “amido de milho”.", "Não é fubá nem farinha de milho."],
      falta: "Só tem a de 500 g? Pode levar." },
    { id: "condensado", nome: "Leite condensado", qtd: "1 lata", tam: "395 g. Fica perto do creme de leite e das gelatinas.", fotos: ["condensado0"],
      como: ["Procure “leite condensado integral”.", "A lata não pode estar amassada nem estufada.", "Não pegue “mistura láctea condensada”: a embalagem é parecida, mas é outro produto."],
      falta: "Não tem em lata? A caixinha de 395 g é igual e serve." },
    { id: "noz", nome: "Nozes sem casca", qtd: "1 pacote", tam: "100 g a 150 g. Ficam com as castanhas e frutas secas.", fotos: ["noz0", "noz2"],
      como: ["Claras e inteiras, ou em metades.", "Não leve se estiverem muito escuras ou com pó.", "Não é noz-moscada, que é um tempero."],
      falta: "Só tem com casca? Leve uns 300 g. Se não tiver nenhuma, leve noz-pecã." }
  ]},
  { nome: "Biscoitos e chocolates", cor: "#6d3350", capa: "champagne2", onde: "Geralmente corredores vizinhos. O chocolate também pode estar perto do caixa.", itens: [
    { id: "champagne", nome: "Bolacha champagne", qtd: "1 caixa", tam: "150 g a 200 g.", fotos: ["champagne2", "champagne1"],
      como: ["É o biscoito comprido com açúcar por cima, usado em pavê.", "Pode estar escrito “champanhe” ou “champagne”.", "Balance de leve: se parecer tudo quebrado, pegue outra."],
      falta: "Qualquer marca serve. Se os pacotes forem de 100 g ou menos, leve 2. O importado se chama “savoiardi”." },
    { id: "chocolate", nome: "Chocolate amargo", qtd: "2 barras", tam: "80 g a 100 g cada uma.", fotos: ["chocolate0", "chocolate2"],
      como: ["Procure “amargo” e um número de 60% a 70% de cacau.", "Prefira o puro, sem recheio, castanhas ou pedaços crocantes.", "Não pegue “ao leite”."],
      falta: "Não tem amargo? Leve “meio amargo” (40% a 50%). Se as barras forem bem menores que 80 g, leve 3." }
  ]},
  { nome: "Leite", cor: "#1f5c94", capa: "leite9", onde: "Corredor de leites em caixinha, fora da geladeira.", itens: [
    { id: "leite", nome: "Leite integral", qtd: "2 caixas", tam: "1 litro cada uma.", fotos: ["leite9", "leite14", "leite8"],
      como: ["Tem que estar escrito “integral”.", "Não pegue desnatado, semidesnatado nem zero lactose.", "Confira a validade e se a caixa não está estufada."],
      falta: "Qualquer marca serve. Pode ser também o de garrafa, da geladeira: 2 litros no total." }
  ]},
  { nome: "Geladeira", cor: "#0f6a70", capa: "nata1", onde: "Deixe por último, para chegar em casa ainda gelado. Fica com os iogurtes e manteigas.", itens: [
    { id: "nata", nome: "Nata", qtd: "1 pote", tam: "300 g, mais ou menos.", fotos: ["nata1", "nata0"],
      como: ["É um creme branco e grosso, em potinho, sempre gelado.", "Confira a validade e se a tampa está bem fechada.", "Não é requeijão, nem doce de nata."],
      falta: "Se os potes forem pequenos, leve 2. Se não tiver nata, leve creme de leite fresco, da geladeira (garrafinha de 500 ml). Não é o de caixinha." }
  ]}
];
