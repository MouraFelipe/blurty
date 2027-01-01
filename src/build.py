s=open('src/app.html').read()
parts={'/*MASCOTS*/':'mascots.js','/*MASCOT_ART*/':'mascot-art.js','/*BLOCK1*/':'block1.js','/*BLOCK2*/':'block2.js','/*BLOCK3*/':'block3.js','/*BLOCK4*/':'block4.js','/*BLOCK5*/':'block5.js','/*BLOCK6*/':'block6.js','/*BLOCK7*/':'block7.js','/*BLOCK8*/':'block8.js','/*BLOCK9*/':'block9.js','/*BLOCK10*/':'block10.js','/*BLOCK11*/':'block11.js','/*BLOCK12*/':'block12.js',
       '/*CHALLENGES*/':'challenges.js','/*DE_BLOCK1*/':'de-block1.js','/*DE_COURSE*/':'de-course.js','/*WORDS_EN*/':'words-en.js','/*TRAIN_EN*/':'train-en.js','/*PARTIDA*/':'partida.js','/*ABERTURA*/':'abertura.js','/*MINIGAMES*/':'minigames.js','/*SUDOKU_CORE*/':'sudoku-core.js','/*SUDOKU*/':'sudoku.js','/*MISSAO_DATA*/':'missao-data.js','/*MISSAO*/':'missao.js','/*PROVA_DATA*/':'prova-data.js','/*PROVA*/':'prova.js'}
for k,f in parts.items():
    assert k in s, k
    s=s.replace(k,open('src/'+f).read())
open('index.html','w').write(s)
