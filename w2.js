window.DAYS=window.DAYS||[];
window.DAYS.push(
{n:8,date:'02/12',title:'Supermercado, preços e o acusativo',min:55,
secs:[
{h:'No supermercado',lead:'Os produtos que você vai comprar toda semana.',blocks:[
 {cards:[["der","","der Supermarkt","o supermercado"],["das","","das Brot","o pão"],["die","","die Milch","o leite"],["das","","das Wasser","a água"],["der","","der Käse","o queijo"],["das","","das Obst","as frutas"],["das","","das Gemüse","os legumes e verduras"],["das","","das Fleisch","a carne"],["das","plural: die Eier","das Ei","o ovo"],["der","","der Reis","o arroz"],["die","plural","die Nudeln","o macarrão"],["der","","der Kaffee","o café"],["der","","der Zucker","o açúcar"],["die","","die Butter","a manteiga"]],
  tip:'<b>das Obst</b> e <b>das Gemüse</b> são palavras coletivas no singular: "as frutas" e "os legumes". Para uma fruta só, use o nome dela: <i>ein Apfel</i>.'}]},
{h:'Perguntar e pagar',blocks:[
 {cards:[["","","Was kostet das?","Quanto custa isso?"],["","plural","Was kosten die Äpfel?","Quanto custam as maçãs?"],["","","Das kostet zwei Euro fünfzig.","Isso custa 2,50 €."],["","","Ich möchte ein Kilo Äpfel.","Eu queria um quilo de maçãs."],["","","Wo finde ich die Milch?","Onde eu encontro o leite?"],["","","Haben Sie Brot?","O senhor tem pão?"],["","caixa pergunta","Sonst noch etwas?","Mais alguma coisa?"],["","","Nein, danke. Das ist alles.","Não, obrigado. É tudo."],["","caixa pergunta","Brauchen Sie eine Tüte?","O senhor precisa de uma sacola?"]],
  tip:'<b>Como se fala o preço:</b> <i>2,50 €</i> = <i>zwei Euro fünfzig</i>. <i>0,99 €</i> = <i>neunundneunzig Cent</i>. Em alemão a vírgula separa os centavos, como no Brasil. Sacolas são pagas, então leve uma bolsa.'}]},
{h:'O acusativo (objeto direto)',lead:'Quando a coisa é o objeto do verbo (o que você compra, quer, tem, precisa), só o masculino muda.',blocks:[
 {formula:'der → <span>den</span> · ein → <span>einen</span> · kein → <span>keinen</span>',cards:[["der → den","","Ich nehme den Käse.","Eu levo o queijo."],["ein → einen","","Ich kaufe einen Apfel.","Eu compro uma maçã."],["ein → einen","","Ich möchte einen Kaffee.","Eu queria um café."],["kein → keinen","","Ich habe keinen Zucker.","Eu não tenho açúcar."],["die: igual","","Ich kaufe die Milch.","Eu compro o leite."],["das: igual","","Ich nehme das Brot.","Eu levo o pão."]],
  tip:'<b>Só o masculino muda.</b> <i>die</i>, <i>das</i>, <i>eine</i> e o plural ficam iguais. Pergunte: o substantivo é <i>der</i> e é o objeto do verbo? Então vira <i>den</i> / <i>einen</i> / <i>keinen</i>.'}]}],
ex:[
 {t:'mc',h:'Revisão da semana 1',items:[["halb zehn",["9:30","10:30"],"9:30"],["___ Montag arbeite ich.",["Am","Im","Um"],"Am"],["Wir ___ heute frei.",["haben","sind"],"haben"],["Plural de die Lampe",["die Lampen","die Lampe"],"die Lampen"]]},
 {t:'mc',h:'Acusativo',items:[["Ich kaufe ___ Apfel.",["ein","einen","eine"],"einen"],["Ich möchte ___ Flasche Wasser.",["einen","eine","ein"],"eine"],["Ich nehme ___ Käse.",["der","den","das"],"den"],["Ich habe ___ Zucker.",["kein","keinen","keine"],"keinen"],["Ich kaufe ___ Brot.",["den","das","die"],"das"],["Ich brauche ___ Tüte.",["einen","eine"],"eine"]]},
 {t:'dict',h:'Ditado de preços',lead:'Ouça e escreva o preço, como 2,50.',items:[[["2,50","2.50"],"zwei Euro fünfzig","2,50 €"],[["1,99","1.99"],"ein Euro neunundneunzig","1,99 €"],[["0,89","0.89"],"neunundachtzig Cent","0,89 €"],[["4,20","4.20"],"vier Euro zwanzig","4,20 €"],[["12,30","12.30"],"zwölf Euro dreißig","12,30 €"]]},
 {t:'fill',h:'No caixa',lines:["Kassiererin: Guten Tag! Brauchen Sie eine {Tüte|Tuete}?","Du: Nein, danke. Was {kostet} das?","Kassiererin: Das macht zwölf Euro dreißig.","Du: Kann ich mit {Karte} zahlen?","Kassiererin: Ja, natürlich. Sonst noch {etwas}?","Du: Nein, das ist {alles}."],say:'Guten Tag! Brauchen Sie eine Tüte? Nein, danke. Was kostet das? Das macht zwölf Euro dreißig. Kann ich mit Karte zahlen? Ja, natürlich. Sonst noch etwas? Nein, das ist alles.'},
 {t:'tr',h:'Traduza para o alemão',items:[["Quanto custa isso?",["Was kostet das?","Wie viel kostet das?"]],["Eu queria um café.",["Ich möchte einen Kaffee."]],["Onde eu encontro o leite?",["Wo finde ich die Milch?"]],["Eu não tenho açúcar.",["Ich habe keinen Zucker."]],["É tudo.",["Das ist alles."]]]}],
quiz:[
 ["No acusativo, qual gênero muda?",["só o masculino","só o feminino","todos"],"só o masculino","der → den, ein → einen, kein → keinen."],
 ["“Sonst noch etwas?” significa",["Mais alguma coisa?","Quer sacola?","Cartão ou dinheiro?"],"Mais alguma coisa?","Pergunta clássica do caixa."],
 ["Como se fala 3,50 €?",["drei fünfzig Euro","drei Euro fünfzig","Euro drei fünfzig"],"drei Euro fünfzig","Primeiro os euros, depois os centavos."],
 ["Ich möchte ___ Kaffee.",["ein","einen"],"einen","Kaffee é der, e é objeto: einen."],
 ["“das Gemüse” é",["as frutas","os legumes e verduras","a carne"],"os legumes e verduras","Das Obst são as frutas."],
 ["Ich nehme ___ Brot.",["den","das"],"das","Brot é neutro, e o neutro não muda no acusativo."]],
task:'Escreva a sua <b>lista de compras da semana</b> em alemão, com artigos. Depois escreva <b>5 frases no acusativo</b> (<i>Ich kaufe einen…, Ich brauche den…</i>).'},

{n:9,date:'03/12',title:'Padaria e restaurante: pedir e pagar',min:50,
secs:[
{h:'Na padaria (die Bäckerei)',lead:'A padaria é parte da rotina alemã, principalmente de manhã.',blocks:[
 {cards:[["das","","das Brötchen","o pãozinho"],["die","","die Brezel","o pretzel"],["der","","der Kuchen","o bolo"],["das","","das Croissant","o croissant"],["der","","der Tee","o chá"],["","","Ich hätte gern zwei Brötchen.","Eu gostaria de dois pãezinhos."],["","","Einmal Kaffee, bitte.","Um café, por favor."],["","atendente pergunta","Zum Mitnehmen oder zum Hieressen?","Pra viagem ou pra comer aqui?"],["","","Zum Mitnehmen, bitte.","Pra viagem, por favor."]],
  tip:'<b>Ich hätte gern…</b> é o jeito mais educado de pedir, muito usado em lojas. <b>Einmal, zweimal</b> (uma vez, duas vezes) é o jeito rápido de dizer a quantidade: <i>Zweimal Kaffee</i> = dois cafés.'}]},
{h:'No restaurante',blocks:[
 {h3:'Chegar e pedir',cards:[["","","Einen Tisch für zwei, bitte.","Uma mesa para dois, por favor."],["","","Die Speisekarte, bitte.","O cardápio, por favor."],["","garçom pergunta","Was möchten Sie trinken?","O que o senhor deseja beber?"],["","","Ein Wasser, bitte.","Uma água, por favor."],["","garçom pergunta","Mit oder ohne Kohlensäure?","Com ou sem gás?"],["","","Ich nehme die Suppe.","Eu vou querer a sopa."],["","","Was empfehlen Sie?","O que o senhor recomenda?"],["","","Es schmeckt sehr gut!","Está muito gostoso!"]]},
 {h3:'Pagar',cards:[["","","Die Rechnung, bitte.","A conta, por favor."],["","mais informal","Zahlen, bitte.","A conta, por favor."],["","garçom pergunta","Zusammen oder getrennt?","Junto ou separado?"],["","","Getrennt, bitte.","Separado, por favor."],["","garçom pergunta","Bar oder mit Karte?","Dinheiro ou cartão?"],["","ao pagar","Stimmt so.","Pode ficar com o troco."]],
  tip:'<b>Gorjeta:</b> o normal é arredondar uns 5 a 10%. Você diz o total que quer pagar (conta de 18,40 €: "<i>Zwanzig, bitte</i>") ou entrega o dinheiro e diz <i>Stimmt so</i>. <b>Pagar separado</b> (<i>getrennt</i>) é muito comum entre amigos e colegas.'}]}],
ex:[
 {t:'mc',h:'Revisão do Dia 8',items:[["Ich kaufe ___ Apfel.",["ein","einen"],"einen"],["“Das ist alles” significa",["É tudo","É caro"],"É tudo"],["Como se fala 1,50 €?",["ein Euro fünfzig","fünfzig ein Euro"],"ein Euro fünfzig"]]},
 {t:'mc',h:'O que dizer?',items:[["Você quer levar o café:",["Zum Mitnehmen, bitte.","Zum Hieressen, bitte.","Stimmt so."],"Zum Mitnehmen, bitte."],["Você quer a conta:",["Die Speisekarte, bitte.","Die Rechnung, bitte.","Guten Appetit!"],"Die Rechnung, bitte."],["O garçom pergunta “Zusammen oder getrennt?”. Ele quer saber",["se a conta é junta ou separada","se você paga com cartão","se quer água com gás"],"se a conta é junta ou separada"],["“Stimmt so” significa",["Pode ficar com o troco","A comida está certa","Está aberto"],"Pode ficar com o troco"],["Água sem gás é",["Wasser ohne Kohlensäure","Wasser mit Kohlensäure"],"Wasser ohne Kohlensäure"]]},
 {t:'fill',h:'No restaurante',lines:["Kellner: Was möchten Sie {trinken}?","Du: Ein {Wasser}, bitte. Ohne Kohlensäure.","Kellner: Und zum Essen?","Du: Ich {nehme} die Suppe.","Du (depois): Die {Rechnung}, bitte.","Kellner: Zusammen oder {getrennt}?"],say:'Was möchten Sie trinken? Ein Wasser, bitte. Ohne Kohlensäure. Und zum Essen? Ich nehme die Suppe. Die Rechnung, bitte. Zusammen oder getrennt?'},
 {t:'tr',h:'Traduza para o alemão',items:[["Eu gostaria de dois pãezinhos.",["Ich hätte gern zwei Brötchen.","Ich möchte zwei Brötchen."]],["O cardápio, por favor.",["Die Speisekarte, bitte."]],["A conta, por favor.",["Die Rechnung, bitte.","Zahlen, bitte."]],["Está muito gostoso!",["Es schmeckt sehr gut!"]],["Pra viagem, por favor.",["Zum Mitnehmen, bitte."]]]}],
quiz:[
 ["“Ich hätte gern…” é",["um pedido educado","uma reclamação","um agradecimento"],"um pedido educado","Equivale a “eu gostaria de…”."],
 ["“Zweimal Kaffee” significa",["café duplo","dois cafés","café duas vezes ao dia"],"dois cafés","Einmal, zweimal… indica a quantidade no pedido."],
 ["Gorjeta comum na Alemanha",["não se dá","uns 5 a 10%","sempre 20%"],"uns 5 a 10%","Arredonde o valor ou diga Stimmt so."],
 ["“Kohlensäure” na água é",["gelo","gás","limão"],"gás","Mit Kohlensäure = com gás."],
 ["“Was empfehlen Sie?” pergunta",["o preço","a recomendação","o horário"],"a recomendação","Empfehlen = recomendar."],
 ["“Es schmeckt sehr gut” fala sobre",["o sabor","o preço","o atendimento"],"o sabor","Schmecken = ter gosto, estar gostoso."]],
task:'Escreva um <b>diálogo de 8 linhas</b> numa padaria ou num restaurante, do pedido até o pagamento.'},

{n:10,date:'04/12',title:'Verbos modais: können, müssen, wollen, möchten',min:55,
secs:[
{h:'A regra dos modais',lead:'O modal vai na 2ª posição e o outro verbo vai no infinitivo, no fim da frase.',blocks:[
 {formula:'Ich <span>kann</span> gut <span>kochen</span>.',tip:'Nos modais, <b>ich</b> e <b>er/sie/es</b> são iguais e não levam terminação: <i>ich kann, er kann</i>; <i>ich muss, er muss</i>.'}]},
{h:'Conjugação',blocks:[
 {h3:'können · poder, conseguir, saber fazer',cards:[["ich","","ich kann","eu posso"],["du","","du kannst","você pode"],["er / sie / es","","er kann","ele pode"],["wir","","wir können","nós podemos"],["ihr","","ihr könnt","vocês podem"],["sie / Sie","","sie können","eles podem"]]},
 {h3:'müssen · precisar, ter que',cards:[["ich","","ich muss","eu preciso"],["du","","du musst","você precisa"],["er / sie / es","","er muss","ele precisa"],["wir","","wir müssen","nós precisamos"],["ihr","","ihr müsst","vocês precisam"],["sie / Sie","","sie müssen","eles precisam"]]},
 {h3:'wollen · querer (direto)',cards:[["ich","","ich will","eu quero"],["du","","du willst","você quer"],["er / sie / es","","er will","ele quer"],["wir","","wir wollen","nós queremos"],["ihr","","ihr wollt","vocês querem"],["sie / Sie","","sie wollen","eles querem"]]},
 {h3:'möchten · gostaria (educado)',cards:[["ich","","ich möchte","eu gostaria"],["du","","du möchtest","você gostaria"],["er / sie / es","","er möchte","ele gostaria"],["wir","","wir möchten","nós gostaríamos"],["ihr","","ihr möchtet","vocês gostariam"],["sie / Sie","","sie möchten","eles gostariam"]],
  tip:'<b>wollen × möchten:</b> <i>Ich will</i> é direto, quase exigente. <i>Ich möchte</i> é educado. Com o chefe e em lojas, prefira <i>möchte</i>. Atenção: <i>Ich will</i> não é "eu vou" (futuro), é "eu quero".'}]},
{h:'Frases para o trabalho',blocks:[
 {cards:[["","","Kann ich helfen?","Posso ajudar?"],["","","Können Sie mir helfen?","O senhor pode me ajudar?"],["","","Ich kann das nicht.","Eu não consigo fazer isso."],["","","Ich muss heute lange arbeiten.","Eu preciso trabalhar até tarde hoje."],["","","Du musst Handschuhe tragen.","Você precisa usar luvas."],["","","Ich will mehr Deutsch lernen.","Eu quero aprender mais alemão."],["","","Ich möchte eine Pause machen.","Eu gostaria de fazer uma pausa."],["","","Wir müssen pünktlich sein.","Nós precisamos ser pontuais."]]}]}],
ex:[
 {t:'mc',h:'Revisão do Dia 9',items:[["A conta, por favor:",["Die Rechnung, bitte.","Die Speisekarte, bitte."],"Die Rechnung, bitte."],["“getrennt” significa",["separado","junto"],"separado"],["Pedido educado:",["Ich hätte gern…","Gib mir…"],"Ich hätte gern…"]]},
 {t:'mc',h:'Escolha o modal certo',items:[["Ich ___ gut kochen.",["kann","kannst","können"],"kann"],["Du ___ morgen arbeiten.",["muss","musst","müssen"],"musst"],["Wir ___ Deutsch lernen.",["will","willst","wollen"],"wollen"],["___ Sie mir helfen?",["Kann","Kannst","Können"],"Können"],["Er ___ einen Kaffee.",["möchte","möchtest","möchten"],"möchte"],["Ihr ___ pünktlich sein.",["müsst","müssen","muss"],"müsst"]]},
 {t:'mc',h:'Onde fica o infinitivo?',items:[["Qual frase está certa?",["Ich muss heute arbeiten.","Ich muss arbeiten heute.","Ich heute muss arbeiten."],"Ich muss heute arbeiten."],["Qual frase está certa?",["Kannst du mir helfen?","Kannst helfen du mir?","Du kannst mir helfen?"],"Kannst du mir helfen?"],["Qual frase está certa?",["Ich möchte eine Pause machen.","Ich möchte machen eine Pause."],"Ich möchte eine Pause machen."]]},
 {t:'fill',h:'Complete',lines:["1. Ich {muss} heute lange arbeiten. (müssen)","2. {Kannst} du mir helfen? (können)","3. Wir {wollen} am Wochenende nach Berlin fahren. (wollen)","4. Er {möchte|moechte} eine Pause machen. (möchten)","5. Ihr {könnt|koennt} gut Deutsch sprechen. (können)"],say:'Ich muss heute lange arbeiten. Kannst du mir helfen? Wir wollen am Wochenende nach Berlin fahren. Er möchte eine Pause machen. Ihr könnt gut Deutsch sprechen.'},
 {t:'tr',h:'Traduza para o alemão',items:[["Posso ajudar?",["Kann ich helfen?"]],["Você precisa trabalhar hoje? (informal)",["Musst du heute arbeiten?"]],["Eu quero aprender alemão.",["Ich will Deutsch lernen."]],["Eu gostaria de fazer uma pausa.",["Ich möchte eine Pause machen."]],["O senhor pode me ajudar?",["Können Sie mir helfen?"]],["Eu não consigo fazer isso.",["Ich kann das nicht."]]]}],
quiz:[
 ["Onde vai o segundo verbo numa frase com modal?",["logo depois do modal","no fim, no infinitivo","no começo"],"no fim, no infinitivo","Ich kann gut kochen."],
 ["“Ich will” significa",["eu vou (futuro)","eu quero","eu posso"],"eu quero","Falso amigo do inglês will."],
 ["Mais educado para pedir:",["Ich will einen Kaffee.","Ich möchte einen Kaffee."],"Ich möchte einen Kaffee.","Möchte é educado."],
 ["er + müssen =",["er musst","er muss","er müsst"],"er muss","Ich e er são iguais nos modais."],
 ["“Du musst Handschuhe tragen” significa",["Você pode usar luvas","Você precisa usar luvas","Você quer luvas"],"Você precisa usar luvas","Müssen = precisar, ter que."],
 ["“Ich kann das nicht” significa",["Eu não consigo fazer isso","Eu não quero isso","Eu não preciso disso"],"Eu não consigo fazer isso","Können = poder, conseguir."]],
task:'Escreva <b>3 frases com cada modal</b> (können, müssen, wollen, möchten) pensando no seu trabalho na Alemanha.'},

{n:11,date:'05/12',title:'Transporte e direções',min:55,
secs:[
{h:'Transporte',lead:'O transporte público alemão é muito usado. Estas palavras aparecem nas placas e nos avisos.',blocks:[
 {cards:[["der","","der Bahnhof","a estação de trem"],["der","abrevia Hbf","der Hauptbahnhof","a estação central"],["die","","die Haltestelle","o ponto / a parada"],["der","","der Bus","o ônibus"],["der","","der Zug","o trem"],["die","","die U-Bahn","o metrô"],["die","","die S-Bahn","o trem urbano"],["die","","die Straßenbahn","o bonde"],["die","","die Fahrkarte","a passagem"],["der","","der Fahrkartenautomat","a máquina de passagens"],["das","","das Gleis","a plataforma"],["die","","die Abfahrt","a partida"],["die","","die Ankunft","a chegada"],["die","","die Verspätung","o atraso"],["","verbo separável","umsteigen","fazer baldeação"]],
  tip:'<b>Fiscalização:</b> em muitas cidades não tem catraca, mas tem fiscal. Viajar sem passagem dá multa. Em alguns lugares o bilhete de papel precisa ser carimbado (<i>entwerten</i>) antes de embarcar. Existe também o <b>Deutschlandticket</b>, um passe mensal para o transporte regional do país inteiro. Vale pesquisar o preço atual antes de ir.'}]},
{h:'Direções',blocks:[
 {cards:[["","","links","à esquerda"],["","","rechts","à direita"],["","","geradeaus","em frente"],["","","an der Ampel","no semáforo"],["","","um die Ecke","virando a esquina"],["","","gegenüber","do outro lado / em frente a"],["","","in der Nähe","perto"],["","","weit","longe"],["","","zu Fuß","a pé"]]},
 {h3:'Pedir e entender o caminho',cards:[["","","Entschuldigung, wo ist der Bahnhof?","Com licença, onde fica a estação?"],["","","Wie komme ich zum Bahnhof?","Como eu chego na estação?"],["","resposta","Gehen Sie geradeaus und dann links.","Siga em frente e depois à esquerda."],["","","Ist das weit?","É longe?"],["","resposta","Nein, nur fünf Minuten zu Fuß.","Não, só cinco minutos a pé."]]}]},
{h:'Comprar passagem',blocks:[
 {cards:[["","","Eine Fahrkarte nach München, bitte.","Uma passagem para Munique, por favor."],["","atendente pergunta","Einfach oder hin und zurück?","Só ida ou ida e volta?"],["","","Hin und zurück, bitte.","Ida e volta, por favor."],["","","Von welchem Gleis fährt der Zug?","De qual plataforma sai o trem?"],["","","Muss ich umsteigen?","Eu preciso fazer baldeação?"],["","aviso","Der Zug hat zehn Minuten Verspätung.","O trem está dez minutos atrasado."]]}]}],
ex:[
 {t:'mc',h:'Revisão do Dia 10',items:[["Ich ___ heute arbeiten.",["muss","musst"],"muss"],["Qual frase está certa?",["Ich kann gut kochen.","Ich kann kochen gut."],"Ich kann gut kochen."],["Pedido educado:",["Ich will…","Ich möchte…"],"Ich möchte…"]]},
 {t:'mc',h:'O que significa?',items:[["geradeaus",["em frente","à direita","atrás"],"em frente"],["links",["à esquerda","à direita","perto"],"à esquerda"],["umsteigen",["fazer baldeação","descer","comprar passagem"],"fazer baldeação"],["hin und zurück",["ida e volta","só ida","primeira classe"],"ida e volta"],["Verspätung",["atraso","partida","plataforma"],"atraso"],["das Gleis",["a plataforma","a passagem","o ponto de ônibus"],"a plataforma"]]},
 {t:'fill',h:'Pedindo direção',lines:["Du: Entschuldigung, wie {komme} ich zum Bahnhof?","Frau: Gehen Sie {geradeaus} und dann {links}.","Du: Ist das {weit}?","Frau: Nein, nur fünf Minuten zu {Fuß|Fuss}.","Du: Vielen {Dank}!"],say:'Entschuldigung, wie komme ich zum Bahnhof? Gehen Sie geradeaus und dann links. Ist das weit? Nein, nur fünf Minuten zu Fuß. Vielen Dank!'},
 {t:'tr',h:'Traduza para o alemão',items:[["Onde fica a estação?",["Wo ist der Bahnhof?"]],["Uma passagem para Berlim, por favor.",["Eine Fahrkarte nach Berlin, bitte."]],["Eu preciso fazer baldeação?",["Muss ich umsteigen?"]],["O trem está atrasado.",["Der Zug hat Verspätung."]],["É longe?",["Ist das weit?"]]]}],
quiz:[
 ["“Hbf” nas placas é",["o hospital","a estação central","o shopping"],"a estação central","Hauptbahnhof."],
 ["“Einfach” na compra de passagem é",["só ida","ida e volta","promoção"],"só ida","Hin und zurück = ida e volta."],
 ["“Wie komme ich zum Bahnhof?” pergunta",["o horário do trem","como chegar na estação","o preço da passagem"],"como chegar na estação","Wie komme ich zu… = como chego em…"],
 ["“gegenüber” significa",["do outro lado","embaixo","depois"],"do outro lado","Die Bank ist gegenüber = o banco fica do outro lado."],
 ["Sem passagem no transporte público",["não tem problema","pode dar multa","só paga na saída"],"pode dar multa","Há fiscalização mesmo sem catraca."],
 ["“zu Fuß” significa",["de bicicleta","a pé","de carro"],"a pé","Fünf Minuten zu Fuß."]],
task:'Descreva em alemão o <b>caminho da sua casa até o trabalho</b> ou até a faculdade, usando links, rechts, geradeaus e o transporte que você usa.'},

{n:12,date:'06/12',title:'Moradia: casa dividida, lixo e problemas',min:55,
secs:[
{h:'A casa',lead:'Provavelmente você vai morar num quarto com cozinha e banheiro divididos.',blocks:[
 {cards:[["die","","die Wohnung","o apartamento"],["das","","das Zimmer","o quarto"],["die","casa dividida","die WG","a república"],["der / die","","der Mitbewohner / die Mitbewohnerin","o colega / a colega de casa"],["die","","die Küche","a cozinha"],["das","","das Bad","o banheiro"],["die","","die Dusche","o chuveiro"],["der","","der Kühlschrank","a geladeira"],["der","","der Herd","o fogão"],["die","","die Waschmaschine","a máquina de lavar"],["die","","die Heizung","o aquecedor"],["der","","der Schlüssel","a chave"],["die","","die Miete","o aluguel"],["der","","der Hausmeister","o zelador"]],
  tip:'<b>WG</b> (lê-se "vê-guê") é a abreviação de <i>Wohngemeinschaft</i>: várias pessoas dividindo um apartamento. Costuma ter um <b>Putzplan</b>, a escala de limpeza da casa.'}]},
{h:'Regras da casa e lixo',lead:'Separar o lixo é levado a sério na Alemanha.',blocks:[
 {cards:[["preta ou cinza","","der Restmüll","o lixo comum"],["marrom","","der Biomüll","o lixo orgânico"],["amarela","","der Gelbe Sack / die Gelbe Tonne","embalagens de plástico e metal"],["azul","","das Altpapier","papel e papelão"],["contêiner na rua","","das Altglas","vidro, separado por cor"],["","","die Ruhezeit","o horário de silêncio"]],
  tip:'<b>As cores das lixeiras podem mudar</b> de cidade para cidade. Na dúvida, pergunte: <i>Wo kommt das hin?</i> (onde isso vai?). Garrafas com <b>Pfand</b> não vão no lixo: você devolve no mercado (isso vem no Dia 19). <b>Ruhezeit:</b> normalmente silêncio das 22h às 6h e no domingo.'}]},
{h:'Avisar que algo quebrou',blocks:[
 {cards:[["","","Die Heizung funktioniert nicht.","O aquecedor não funciona."],["","","Die Dusche ist kaputt.","O chuveiro está quebrado."],["","","Das Licht geht nicht.","A luz não acende."],["","","Es ist zu kalt im Zimmer.","Está frio demais no quarto."],["","","Können Sie das reparieren?","O senhor pode consertar isso?"],["","","Wann kommt der Hausmeister?","Quando vem o zelador?"],["","","Wo kommt das hin?","Onde isso vai? (no lixo)"]],
  tip:'<b>funktioniert nicht</b> e <b>ist kaputt</b> resolvem quase tudo. Mande também uma foto pelo celular: <i>Ich schicke Ihnen ein Foto</i> (vou mandar uma foto para o senhor).'}]}],
ex:[
 {t:'mc',h:'Revisão do Dia 11',items:[["geradeaus",["em frente","à esquerda"],"em frente"],["Muss ich ___?",["umsteigen","umsteige"],"umsteigen"],["“Verspätung” é",["atraso","chegada"],"atraso"]]},
 {t:'mc',h:'Onde vai o lixo?',items:[["Casca de banana",["Biomüll","Altpapier","Gelber Sack"],"Biomüll"],["Caixa de papelão",["Altpapier","Restmüll","Biomüll"],"Altpapier"],["Pote de iogurte de plástico",["Gelber Sack / Gelbe Tonne","Biomüll","Altglas"],"Gelber Sack / Gelbe Tonne"],["Pote de vidro de geleia",["Altglas","Gelber Sack","Restmüll"],"Altglas"],["“Ruhezeit” significa",["horário de silêncio","dia da faxina","dia do aluguel"],"horário de silêncio"]]},
 {t:'fill',h:'Complete',lines:["1. Die Heizung {funktioniert} nicht.","2. Die Dusche ist {kaputt}.","3. Können Sie das {reparieren}?","4. Wo ist die {Küche|Kueche}?","5. Die {Miete} ist hoch."],say:'Die Heizung funktioniert nicht. Die Dusche ist kaputt. Können Sie das reparieren? Wo ist die Küche? Die Miete ist hoch.'},
 {t:'tr',h:'Traduza para o alemão',items:[["O aquecedor não funciona.",["Die Heizung funktioniert nicht."]],["Meu quarto é pequeno.",["Mein Zimmer ist klein."]],["Onde fica o banheiro?",["Wo ist das Bad?","Wo ist die Toilette?"]],["O chuveiro está quebrado.",["Die Dusche ist kaputt."]],["Quando vem o zelador?",["Wann kommt der Hausmeister?"]]]}],
quiz:[
 ["“WG” é",["um banheiro","uma casa dividida","um bairro"],"uma casa dividida","Wohngemeinschaft."],
 ["Garrafa com Pfand vai",["no Gelber Sack","de volta ao mercado","no Restmüll"],"de volta ao mercado","Você recebe o valor do depósito."],
 ["“kaputt” significa",["quebrado","sujo","caro"],"quebrado","Die Dusche ist kaputt."],
 ["“der Hausmeister” é",["o dono da casa","o zelador","o vizinho"],"o zelador","O dono que aluga é der Vermieter."],
 ["Horário de silêncio mais comum",["das 22h às 6h e domingo","das 12h às 14h","só no sábado"],"das 22h às 6h e domingo","Ruhezeit."],
 ["“Wo kommt das hin?” serve para perguntar",["onde jogar algo fora / guardar","quem chegou","quando acaba"],"onde jogar algo fora / guardar","Muito útil na separação do lixo."]],
task:'Descreva o <b>seu quarto</b> em 5 frases e escreva uma <b>mensagem ao zelador</b> avisando que algo não funciona.'},

{n:13,date:'07/12',title:'Verbos separáveis e a sua rotina',min:55,
secs:[
{h:'Como funcionam',lead:'Alguns verbos têm um prefixo que se separa e vai para o fim da frase.',blocks:[
 {formula:'aufstehen → Ich <span>stehe</span> um sechs Uhr <span>auf</span>.',tip:'O verbo vai para a 2ª posição como sempre, e o prefixo (<i>auf, an, ein, mit…</i>) fecha a frase. No infinitivo, ele volta a ficar junto: <i>Ich muss um sechs Uhr <b>aufstehen</b></i>.'}]},
{h:'Verbos separáveis do dia a dia',blocks:[
 {cards:[["aufstehen","levantar","Ich stehe früh auf.","Eu levanto cedo."],["anfangen","começar · du fängst an","Die Arbeit fängt um sieben an.","O trabalho começa às sete."],["aufhören","parar, terminar","Wir hören um drei Uhr auf.","Nós paramos às três horas."],["einkaufen","fazer compras","Ich kaufe am Samstag ein.","Eu faço compras no sábado."],["anrufen","ligar (telefone)","Ich rufe meine Familie an.","Eu ligo para minha família."],["mitkommen","vir junto","Kommst du mit?","Você vem junto?"],["ankommen","chegar","Der Zug kommt um acht an.","O trem chega às oito."],["aufräumen","arrumar","Ich räume mein Zimmer auf.","Eu arrumo meu quarto."],["fernsehen","ver TV · du siehst fern","Abends sehe ich fern.","À noite eu vejo TV."]],
  tip:'<b>anfangen</b> e <b>fernsehen</b> mudam a vogal no <i>du</i> e no <i>er</i>: <i>du fängst an, er fängt an</i>; <i>du siehst fern, er sieht fern</i>.'}]},
{h:'Uma rotina de trabalho',lead:'Ouça a rotina completa e repare onde cada prefixo vai parar.',blocks:[
 {cards:[["","","Ich stehe um fünf Uhr auf.","Eu levanto às cinco horas."],["","","Ich dusche und frühstücke.","Eu tomo banho e tomo café da manhã."],["","","Die Arbeit fängt um sechs Uhr an.","O trabalho começa às seis horas."],["","","Um zehn Uhr mache ich Pause.","Às dez horas eu faço uma pausa."],["","","Um vierzehn Uhr höre ich auf.","Às catorze horas eu paro."],["","","Danach kaufe ich ein.","Depois eu faço compras."],["","","Abends rufe ich meine Familie an.","À noite eu ligo para minha família."],["","","Um zehn Uhr gehe ich ins Bett.","Às dez horas eu vou dormir."]]}]}],
ex:[
 {t:'mc',h:'Revisão do Dia 12',items:[["“kaputt” significa",["quebrado","limpo"],"quebrado"],["Papel vai no",["Altpapier","Biomüll"],"Altpapier"],["Die Heizung ___ nicht.",["funktioniert","kaputt"],"funktioniert"]]},
 {t:'mc',h:'Qual frase está certa?',items:[["aufstehen",["Ich stehe um sechs Uhr auf.","Ich aufstehe um sechs Uhr.","Ich stehe auf um sechs Uhr."],"Ich stehe um sechs Uhr auf."],["anfangen",["Die Arbeit fängt um sieben an.","Die Arbeit anfängt um sieben.","Die Arbeit fängt an um sieben."],"Die Arbeit fängt um sieben an."],["com müssen",["Ich muss früh aufstehen.","Ich muss früh stehen auf.","Ich muss aufstehen früh."],"Ich muss früh aufstehen."],["einkaufen",["Wir kaufen heute ein.","Wir einkaufen heute.","Wir kaufen ein heute."],"Wir kaufen heute ein."],["anrufen",["Ich rufe dich morgen an.","Ich anrufe dich morgen.","Ich rufe an dich morgen."],"Ich rufe dich morgen an."]]},
 {t:'fill',h:'Complete com o verbo e o prefixo',lines:["1. Ich {stehe} um sechs Uhr {auf}. (aufstehen)","2. Die Arbeit {fängt|faengt} um sieben {an}. (anfangen)","3. Abends {rufe} ich meine Familie {an}. (anrufen)","4. Wir {kaufen} am Samstag {ein}. (einkaufen)","5. {Kommst} du {mit}? (mitkommen)"],say:'Ich stehe um sechs Uhr auf. Die Arbeit fängt um sieben an. Abends rufe ich meine Familie an. Wir kaufen am Samstag ein. Kommst du mit?'},
 {t:'tr',h:'Traduza para o alemão',items:[["Eu levanto às seis.",["Ich stehe um sechs Uhr auf.","Ich stehe um sechs auf."]],["O trabalho começa às sete.",["Die Arbeit fängt um sieben Uhr an.","Die Arbeit fängt um sieben an."]],["Eu ligo para minha família.",["Ich rufe meine Familie an."]],["Você vem junto? (informal)",["Kommst du mit?"]],["Eu preciso fazer compras.",["Ich muss einkaufen."]]]}],
quiz:[
 ["Em verbo separável, o prefixo vai",["para o começo","para o fim da frase","some"],"para o fim da frase","Ich stehe um sechs Uhr auf."],
 ["Com modal, o verbo separável fica",["separado","junto, no fim","no começo"],"junto, no fim","Ich muss früh aufstehen."],
 ["du + anfangen =",["du anfängst","du fängst an","du fangst an"],"du fängst an","Muda a vogal e separa."],
 ["“anrufen” significa",["chamar alguém de longe","ligar por telefone","anunciar"],"ligar por telefone","Ich rufe dich an."],
 ["“Kommst du mit?” é um",["convite","pedido de desculpa","aviso"],"convite","Você vem junto?"],
 ["“aufhören” significa",["parar, terminar","ouvir","levantar"],"parar, terminar","Wir hören um drei Uhr auf."]],
task:'Escreva a sua <b>rotina de um dia de trabalho na Alemanha</b> em 8 frases, usando pelo menos 4 verbos separáveis.'},

{n:14,date:'08/12',title:'Revisão e simulação: chegando na cidade',min:55,
secs:[
{h:'Cena 1: na estação',lead:'Você acabou de chegar e precisa ir até o alojamento.',blocks:[
 {cards:[["Du","","Entschuldigung, wo ist der Fahrkartenautomat?","Com licença, onde fica a máquina de passagens?"],["Mann","","Da vorne, rechts.","Ali na frente, à direita."],["Du","","Welcher Bus fährt zur Bergstraße?","Qual ônibus vai para a Bergstraße?"],["Mann","","Die Linie zwölf. Die Haltestelle ist gegenüber.","A linha doze. O ponto fica do outro lado."],["Du","","Vielen Dank!","Muito obrigado!"]]}]},
{h:'Cena 2: no alojamento',blocks:[
 {cards:[["Frau Weber","","Guten Tag! Sie sind Herr Silva?","Boa tarde! O senhor é o Sr. Silva?"],["Du","","Ja, guten Tag! Ich komme aus Brasilien.","Sim, boa tarde! Eu venho do Brasil."],["Frau Weber","","Hier ist Ihr Schlüssel. Ihr Zimmer ist im ersten Stock.","Aqui está sua chave. Seu quarto fica no primeiro andar."],["Du","","Wo ist die Küche?","Onde fica a cozinha?"],["Frau Weber","","Die Küche ist links. Die Ruhezeit beginnt um zweiundzwanzig Uhr.","A cozinha fica à esquerda. O horário de silêncio começa às 22h."]]}]},
{h:'Cena 3: no mercado',blocks:[
 {cards:[["Du","","Entschuldigung, wo finde ich die Milch?","Com licença, onde encontro o leite?"],["Mitarbeiter","","Gang drei, ganz hinten.","Corredor três, lá no fundo."],["Kassiererin","","Das macht acht Euro vierzig. Brauchen Sie eine Tüte?","Dá 8,40 €. Precisa de sacola?"],["Du","","Ja, bitte. Kann ich mit Karte zahlen?","Sim, por favor. Posso pagar com cartão?"],["Kassiererin","","Natürlich. Schönen Tag noch!","Claro. Tenha um bom dia!"]],
  tip:'<b>Schönen Tag noch!</b> (tenha um bom dia) é a despedida mais comum em lojas. Responda <i>Danke, Ihnen auch!</i> (obrigado, para o senhor também).'}]}],
ex:[
 {t:'mc',h:'Revisão da semana 2',items:[["Ich kaufe ___ Apfel.",["ein","einen"],"einen"],["A conta:",["Die Rechnung, bitte.","Die Karte, bitte."],"Die Rechnung, bitte."],["Ich ___ heute lange arbeiten.",["muss","müssen"],"muss"],["umsteigen",["fazer baldeação","descer"],"fazer baldeação"],["Die Dusche ist ___.",["kaputt","funktioniert"],"kaputt"],["Qual frase está certa?",["Ich stehe früh auf.","Ich aufstehe früh."],"Ich stehe früh auf."]]},
 {t:'fill',h:'Na estação',lines:["Du: Eine {Fahrkarte} nach Hamburg, bitte.","Mann: Einfach oder hin und {zurück|zurueck}?","Du: Einfach, bitte. Muss ich {umsteigen}?","Mann: Nein. Der Zug fährt von {Gleis} fünf."],say:'Eine Fahrkarte nach Hamburg, bitte. Einfach oder hin und zurück? Einfach, bitte. Muss ich umsteigen? Nein. Der Zug fährt von Gleis fünf.'},
 {t:'fill',h:'No mercado',lines:["Du: Wo {finde} ich das Brot?","Mitarbeiter: Gang zwei, {links}.","Kassiererin: Das {macht} sechs Euro. Sonst noch etwas?","Du: Nein, das ist {alles}. Schönen Tag noch!"],say:'Wo finde ich das Brot? Gang zwei, links. Das macht sechs Euro. Sonst noch etwas? Nein, das ist alles. Schönen Tag noch!'},
 {t:'tr',h:'Traduza para o alemão',items:[["Onde fica o ponto de ônibus?",["Wo ist die Haltestelle?"]],["Aqui está sua chave.",["Hier ist Ihr Schlüssel.","Hier ist dein Schlüssel."]],["Posso pagar com cartão?",["Kann ich mit Karte zahlen?"]],["Tenha um bom dia!",["Schönen Tag noch!"]],["Eu preciso de uma passagem.",["Ich brauche eine Fahrkarte."]]]}],
quiz:[
 ["“Schönen Tag noch!” se responde com",["Danke, Ihnen auch!","Bitte schön!","Kein Problem!"],"Danke, Ihnen auch!","Obrigado, para o senhor também."],
 ["“im ersten Stock” é",["no térreo","no primeiro andar","no porão"],"no primeiro andar","O térreo é das Erdgeschoss."],
 ["“Gang drei, ganz hinten” indica",["corredor três, lá no fundo","três minutos a pé","a terceira loja"],"corredor três, lá no fundo","Gang = corredor."],
 ["“Die Linie zwölf” é",["a fila doze","a linha doze","a rua doze"],"a linha doze","Linha de ônibus ou bonde."],
 ["“Da vorne” significa",["ali na frente","lá atrás","aqui do lado"],"ali na frente","Vorne = na frente."],
 ["Frau Weber chama você de",["du","Sie"],"Sie","Sie sind Herr Silva?"]],
task:'Escreva o <b>roteiro do seu primeiro dia na cidade</b>: da estação até o alojamento e o mercado, com pelo menos 3 perguntas que você vai fazer.'}
);
