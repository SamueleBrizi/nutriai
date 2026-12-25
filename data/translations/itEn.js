/* itEn.js — dizionario italiano → inglese per cercare nel database USDA (nomi in inglese).
   IT_EN: parola italiana normalizzata (senza accenti) -> token inglesi che devono comparire nel nome USDA.
   IT_STATE: parole di cottura/stato -> token inglese preferito (modificatore opzionale, non obbligatorio).
   USDA_PORTIONS: porzione standard (g) per categoria USDA quando l'utente non indica la quantità. */
export const IT_EN = {
  /* carne */ carne:[], manzo:["beef"], vitello:["veal"], maiale:["pork"], agnello:["lamb"], pollo:["chicken"], tacchino:["turkey"],
  anatra:["duck"], coniglio:["rabbit"], cavallo:["horse"], fegato:["liver"], cuore:["heart"], trippa:["tripe"], lingua:["tongue"],
  bistecca:["beef","steak"], controfiletto:["beef","loin"], filetto:["tenderloin"], costata:["rib"], costine:["ribs"], macinato:["ground"],
  hamburger:["ground","beef"], petto:["breast"], coscia:["thigh"], cosce:["thigh"], ala:["wing"], ali:["wing"], pancetta:["bacon"], bacon:["bacon"],
  prosciutto:["ham"], salame:["salami"], wurstel:["frankfurter"], salsiccia:["sausage"], mortadella:["bologna"], cotechino:["pork","sausage"],
  /* pesce */ salmone:["salmon"], tonno:["tuna"], merluzzo:["cod"], baccala:["cod","salted"], branzino:["bass"], spigola:["bass"], orata:["bream"],
  sogliola:["sole"], platessa:["flatfish"], trota:["trout"], sardine:["sardine"], sardina:["sardine"], acciughe:["anchovy"], alici:["anchovy"],
  sgombro:["mackerel"], aringa:["herring"], pesce:["fish"], spada:["swordfish"], pescespada:["swordfish"], gambero:["shrimp"], gamberi:["shrimp"],
  gamberetti:["shrimp"], scampi:["shrimp"], aragosta:["lobster"], granchio:["crab"], cozze:["mussel"], vongole:["clam"], calamari:["squid"],
  calamaro:["squid"], polpo:["octopus"], seppia:["cuttlefish"], ostriche:["oyster"], ostrica:["oyster"], capesante:["scallop"],
  /* uova e latticini */ uovo:["egg"], uova:["egg"], albume:["egg","white"], tuorlo:["egg","yolk"], latte:["milk"], yogurt:["yogurt"], burro:["butter"],
  panna:["cream"], formaggio:["cheese"], mozzarella:["mozzarella"], parmigiano:["parmesan"], grana:["parmesan"], pecorino:["romano"],
  ricotta:["ricotta"], mascarpone:["cream","cheese"], gorgonzola:["blue","cheese"], provolone:["provolone"], fontina:["fontina"],
  emmental:["swiss","cheese"], brie:["brie"], feta:["feta"], scamorza:["mozzarella"], stracchino:["cheese"], gelato:["ice","cream"],
  /* cereali e pane */ pasta:["pasta"], spaghetti:["spaghetti"], riso:["rice"], farro:["spelt"], orzo:["barley"], avena:["oat"], mais:["corn"],
  polenta:["cornmeal"], farina:["flour"], pane:["bread"], pizza:["pizza"], cracker:["cracker"], grissini:["breadsticks"], biscotti:["cookies"],
  brioche:["croissant"], cereali:["cereal"], quinoa:["quinoa"], couscous:["couscous"], bulgur:["bulgur"], miglio:["millet"], grano:["wheat"],
  segale:["rye"], integrale:["whole"], gnocchi:["gnocchi"], lasagne:["lasagna"], tortellini:["tortellini"], ravioli:["ravioli"],
  /* verdure */ patate:["potato"], patata:["potato"], carote:["carrot"], carota:["carrot"], pomodoro:["tomato"], pomodori:["tomato"],
  zucchine:["squash","zucchini"], zucchina:["squash","zucchini"], melanzane:["eggplant"], melanzana:["eggplant"], peperoni:["pepper"],
  peperone:["pepper"], cipolla:["onion"], cipolle:["onion"], aglio:["garlic"], spinaci:["spinach"], lattuga:["lettuce"], insalata:["lettuce"],
  rucola:["arugula"], cavolfiore:["cauliflower"], broccoli:["broccoli"], cavolo:["cabbage"], verza:["cabbage"], finocchio:["fennel"],
  sedano:["celery"], cetriolo:["cucumber"], cetrioli:["cucumber"], funghi:["mushroom"], fungo:["mushroom"], asparagi:["asparagus"],
  carciofi:["artichoke"], carciofo:["artichoke"], zucca:["pumpkin"], barbabietola:["beet"], radicchio:["chicory"], porro:["leek"],
  fagiolini:["green","beans"], piselli:["peas"], mais_dolce:["sweet","corn"], olive:["olives"], rape:["turnip"], ravanelli:["radish"],
  /* legumi */ fagioli:["beans"], lenticchie:["lentils"], ceci:["chickpeas"], soia:["soy"], tofu:["tofu"], edamame:["edamame"], hummus:["hummus"],
  /* frutta */ mela:["apple"], mele:["apple"], pera:["pear"], pere:["pear"], banana:["banana"], banane:["banana"], arancia:["orange"], arance:["orange"],
  mandarino:["tangerine"], mandarini:["tangerine"], clementine:["tangerine"], limone:["lemon"], pompelmo:["grapefruit"], fragole:["strawberries"],
  fragola:["strawberries"], uva:["grapes"], pesca:["peach"], pesche:["peach"], albicocca:["apricot"], albicocche:["apricot"], ciliegie:["cherries"],
  prugna:["plum"], prugne:["plum"], anguria:["watermelon"], cocomero:["watermelon"], melone:["melon"], kiwi:["kiwi"], ananas:["pineapple"],
  mango:["mango"], papaya:["papaya"], fichi:["figs"], fico:["fig"], datteri:["dates"], melograno:["pomegranate"], mirtilli:["blueberries"],
  lamponi:["raspberries"], more:["blackberries"], avocado:["avocado"], cocco:["coconut"], cachi:["persimmons"], uvetta:["raisins"],
  /* frutta secca */ mandorle:["almonds"], noci:["walnuts"], nocciole:["hazelnuts"], pistacchi:["pistachio"], arachidi:["peanuts"],
  anacardi:["cashew"], pinoli:["pine","nuts"], semi:["seeds"], chia:["chia"], lino:["flaxseed"], sesamo:["sesame"], girasole:["sunflower"],
  castagne:["chestnuts"], /* condimenti */ olio:["oil"], oliva:["olive"], aceto:["vinegar"], sale:["salt"], zucchero:["sugar"], miele:["honey"],
  marmellata:["jams"], maionese:["mayonnaise"], ketchup:["catsup"], senape:["mustard"], pesto:["pesto"], salsa:["sauce"], soia_salsa:["soy","sauce"],
  cioccolato:["chocolate"], cacao:["cocoa"], nutella:["chocolate","hazelnut"], margarina:["margarine"], strutto:["lard"],
  /* bevande */ acqua:["water"], caffe:["coffee"], te:["tea"], birra:["beer"], vino:["wine"], whisky:["whiskey"], vodka:["vodka"], rum:["rum"],
  gin:["gin"], cola:["cola"], aranciata:["orange","soda"], succo:["juice"], spremuta:["juice"], latte_soia:["soy","milk"], limonata:["lemonade"],
  /* altro */ zuppa:["soup"], minestrone:["vegetable","soup"], brodo:["broth"], patatine:["potato","chips"], popcorn:["popcorn"], torta:["cake"],
  crostata:["pie"], ciambella:["doughnut"], budino:["pudding"], merendina:["snack","cake"], barretta:["bar"], proteine:["protein"],
};
/* parole composte a due termini ("latte di soia") gestite come chiave unica con underscore dalla ricerca */
export const IT_PHRASES = { "latte di soia":"latte_soia", "salsa di soia":"soia_salsa", "mais dolce":"mais_dolce", "olio d oliva":"olio oliva" };

export const IT_STATE = {
  cotto:"cooked", cotta:"cooked", cotti:"cooked", cotte:"cooked", bollito:"boiled", bollita:"boiled", lesso:"boiled", lessa:"boiled", lessato:"boiled",
  crudo:"raw", cruda:"raw", crudi:"raw", fresco:"raw", fresca:"raw", grigliato:"grilled", grigliata:"grilled", griglia:"grilled",
  fritto:"fried", fritta:"fried", fritti:"fried", arrosto:"roasted", arrostito:"roasted", forno:"baked", infornato:"baked", al_forno:"baked",
  vapore:"steamed", stufato:"stewed", affumicato:"smoked", affumicata:"smoked", scatola:"canned", inscatolato:"canned", secco:"dried", secca:"dried",
  magro:"lean", magra:"lean", scremato:"nonfat", intero:"whole", integrale:"whole", senza_sale:"without",
};

export const USDA_PORTIONS = { carne:150, pesce:150, verdura:150, frutta:150, dolci:60, bevande:250, latticini:125, legumi:150, grassi:10,
  colazione:40, cereali:80, secca:30, snack:30, pane:50, piatti:250, zuppe:250, salse:20, spezie:2, tuberi:150, uova:50, insalate:100 };
