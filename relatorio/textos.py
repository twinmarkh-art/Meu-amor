import json
D = []
def add(data, sub, *paras): D.append({"data": data, "sub": sub, "paras": list(paras)})

add("Quarta-feira, 02 de setembro de 2026", "Box 85 – Estudante A. K. – Profilaxia",
"No primeiro dia de acompanhamento, fiquei no Box 85 com o estudante A. K., que fez uma profilaxia no paciente. Como era meu primeiro dia na clínica, prestei bastante atenção em tudo: na organização do box, no procedimento e, principalmente, na forma como o estudante tratava o paciente.",
"Antes de começar, ajudei buscando a pasta profilática, o algodão e a gaze. Na hora fiquei com dúvida sobre para que servia a pasta e acabei entendendo melhor o procedimento. A profilaxia serve para limpar os dentes, tirar a placa bacteriana (biofilme) e polir os dentes. É a famosa “limpeza”, que normalmente é feita a cada seis meses. Para passar a pasta, o estudante usou o contra-ângulo com a taça de borracha e a escova de Robinson.",
"Sobre o atendimento, o estudante foi buscar o paciente na sala de espera e conversou um pouco com ele no caminho até o box. Durante o procedimento, passou a pasta nos dentes e, de vez em quando, perguntava se estava tudo bem. Achei isso importante, porque o paciente, deitado e com a boca aberta, quase não consegue falar, então depende de o aluno perguntar.",
"Por outro lado, percebi que ele era um estudante mais fechado. Ele falou com o paciente só o necessário, explicou pouco sobre o que estava fazendo e para que servia cada etapa. Comigo também conversou pouco, então nesse dia aprendi mais observando do que conversando.",
"Mesmo assim, o atendimento foi tranquilo e o procedimento foi bem feito. Esse dia me fez pensar que, além da parte técnica, conversar com o paciente e explicar o que está sendo feito deixa ele mais calmo e com mais confiança. Esse foi um ponto que comecei a observar mais nos outros dias.")

add("Quarta-feira, 09 de setembro de 2026", "Box 9 – Estudante A. M. (Clínica 2) – Início da raspagem",
"A partir desse dia, comecei a acompanhar a estudante A. M., aluna da Clínica 2, no Box 9. O paciente dela estava fazendo tratamento periodontal, que é o tratamento da gengiva, e nesse dia ela começou a raspagem, que serve para tirar o tártaro e a placa que ficam grudados nos dentes e deixam a gengiva inflamada.",
"Logo no começo já deu para ver uma diferença grande em relação à semana anterior. A A. M. recebeu o paciente de forma muito simpática, conversou com ele antes de começar e explicou de um jeito simples o que ia fazer e por que a raspagem era necessária. Ela não usava muitas palavras difíceis, então o paciente entendia o que estava acontecendo.",
"Durante a raspagem, ela conversava o tempo todo. Avisava antes de mudar de lugar na boca, perguntava se estava doendo e se o paciente queria parar um pouco. Quando ele precisava, ela dava uma pausa para ele descansar e fechar a boca. Dava para ver que ele ficava mais tranquilo na cadeira por causa disso.",
"Ela também me deixou ajudar no atendimento, como segurar o sugador e ir buscar materiais quando precisava. Além disso, ia me explicando o que estava fazendo e respondia minhas dúvidas sem deixar de dar atenção ao paciente. Isso fez o acompanhamento ser muito mais proveitoso para mim.",
"No geral, foi um ótimo atendimento, principalmente pela comunicação com o paciente. Foi nesse dia que eu percebi de verdade o quanto o jeito do aluno muda a experiência de quem está sendo atendido.")

add("Quarta-feira, 16 de setembro de 2026", "Box 9 – Estudante A. M. – Continuação da raspagem",
"Nesse dia continuei com a A. M. no Box 9, com o mesmo paciente. Ela continuou a raspagem, já que esse procedimento normalmente é feito em várias consultas, uma parte da boca de cada vez. Passei a maior parte do tempo acompanhando esse procedimento de perto.",
"Quando o paciente chegou, ela perguntou como ele tinha ficado depois da última consulta, se tinha sentido sensibilidade ou algum incômodo, e como estava fazendo a escovação em casa. Achei legal porque mostrou que ela se preocupava com ele mesmo fora da consulta.",
"Durante a raspagem, ela continuou com o mesmo cuidado: avisava o que ia fazer, perguntava se estava tudo bem e parava quando ele pedia. O paciente já estava mais à vontade do que na semana anterior e conversava mais.",
"Eu continuei ajudando no que ela precisava, segurando o sugador e pegando materiais. Também comecei a conversar mais com o paciente nos intervalos, e ele foi se soltando comigo. Percebi que atender o mesmo paciente várias vezes ajuda muito a criar confiança, e que o jeito como o aluno trata o paciente desde o começo faz muita diferença.")

add("Quarta-feira, 23 de setembro de 2026", "Box 9 – Estudante A. M. – Finalização da raspagem",
"Nesse dia a A. M. terminou a raspagem do paciente. Ele veio acompanhado da filha, que era criança e ficou junto durante o atendimento.",
"A estudante foi muito querida, tanto com o paciente quanto com a filha dele. Ela conversou com a menina e deu dois pirulitos para ela. Isso deixou o clima bem mais leve, e deu para ver que o paciente gostou muito do cuidado com a filha.",
"Achei essa atitude muito bonita, porque mostra que ela vê o paciente como uma pessoa, não só como uma boca para tratar. Quando o aluno acolhe também quem está junto, o paciente se sente mais respeitado e confia mais no tratamento.",
"Durante a raspagem, ela continuou explicando o que estava fazendo, avisou que era a última parte e sempre perguntava se ele estava bem ou se queria parar. No final, falou com ele sobre a importância de continuar cuidando dos dentes em casa. Foi um atendimento muito gostoso de acompanhar.")

add("Quarta-feira, 30 de setembro de 2026", "Box 9 – Estudante A. M. – Restauração",
"Nesse dia o atendimento foi uma restauração. O paciente estava incomodado com uma mancha preta no dente, no terceiro molar, e essa era a queixa estética dele.",
"O que mais me chamou atenção foi como a A. M. lidou com isso. Antes de começar, ela ouviu o paciente com calma, entendeu o que estava incomodando e explicou como ia ser feita a restauração e o que dava para melhorar. Assim ele sabia o que esperar do resultado.",
"Achei isso importante porque nem sempre o que incomoda o paciente é o que o dentista acha mais importante. Conversando antes, ela fez o paciente participar da decisão, e ele ficou mais tranquilo.",
"Durante o procedimento, ela continuou explicando cada passo e perguntando se ele estava bem. Eu ajudei segurando o sugador e pegando o que ela precisava, e ela também foi me explicando as etapas da restauração. No final, o paciente ficou satisfeito, e eu percebi que atender bem é também resolver aquilo que realmente incomoda o paciente.")

add("Quarta-feira, 07 de outubro de 2026", "Box 10 – Estudante A. M. – Exames (índice de placa e sangramento)",
"Nesse dia o atendimento foi no Box 10, com a A. M. Ela fez exames de acompanhamento do paciente e me pediu para ajudar a anotar o índice de placa e o índice de sangramento gengival.",
"Esses índices mostram, dente por dente, onde tem placa e onde a gengiva sangra, o que indica inflamação. Eles servem para ver se o tratamento está funcionando e para mostrar ao paciente como está a saúde da boca dele.",
"Foi muito legal participar de verdade do atendimento. Ela ia falando os valores e eu anotava, o que exigiu atenção e me ajudou a entender como esses exames funcionam na prática. Ela também me explicou o que cada registro significava.",
"Com o paciente, ela explicou por que estava fazendo os exames e, no final, mostrou os resultados e apontou os lugares onde ele precisava escovar melhor. Achei muito bom ela usar o exame para ensinar o paciente, porque assim ele também se sente responsável pelo próprio tratamento. Nesse dia o paciente também conversou bastante comigo, e senti que ele já estava bem familiarizado com a minha presença.")

add("Quarta-feira, 14 de outubro de 2026", "Box 56 – Estudante A. L. – Raspagem subgengival",
"Nesse dia o paciente da A. M. faltou, então fui acompanhar a estudante A. L., no Box 56. Ela fez uma raspagem subgengival, que é a raspagem feita abaixo da gengiva, em uma parte mais funda.",
"Esse procedimento costuma ser mais desconfortável, e o que mais me chamou atenção foi o cuidado dela com a dor e o conforto da paciente. O tempo todo ela perguntava como a paciente estava se sentindo, olhava as reações dela e parava quando percebia algum incômodo.",
"A A. L. foi muito comunicativa, tanto com a paciente quanto comigo. Com a paciente, conversava de forma calma e explicava o que estava fazendo. Comigo, deu várias dicas sobre o atendimento e sobre a técnica. Ela também me deixou ajudar, segurando o sugador e pegando materiais.",
"Esse dia foi bom porque pude ver outra estudante atendendo e perceber que essa forma de atender, conversando e cuidando, faz muita diferença. Mesmo sendo um procedimento mais chato, a paciente parecia tranquila e confiante.")

add("Quarta-feira, 04 de novembro de 2026", "Box 9 – Estudante A. M. – Raspagem",
"Depois de duas semanas sem clínica (no dia 21/10 não teve aula por causa da SEMAC e no dia 28/10 por causa do feriado), voltei a acompanhar a A. M. no Box 9. Passei a maior parte do tempo acompanhando a raspagem do paciente.",
"Como fazia tempo desde a última consulta, ela começou perguntando como o paciente estava, se tinha sentido alguma coisa nesse tempo e como estava a escovação em casa. Ele contou como estavam as coisas e a conversa ajudou a retomar o clima das consultas anteriores.",
"Durante a raspagem, ela continuou com o mesmo cuidado de sempre: avisava antes de começar cada parte, perguntava se estava doendo e se ele queria parar. Eu ajudei com o sugador e buscando materiais.",
"O paciente ficou feliz de me ver de novo e conversou bastante comigo. Percebi que, mesmo com a pausa, a confiança dele na estudante continuava, e que isso era resultado do jeito como ela tratou ele desde o começo.")

add("Quarta-feira, 11 de novembro de 2026", "Box 9 – Estudante A. M. – Raspagem",
"Nesse dia acompanhei mais uma sessão de raspagem da A. M. com o paciente. Como sempre, ela explicou o que ia fazer, perguntou se ele estava bem e fez pausas quando ele precisou.",
"Em um momento da consulta, o professor veio avaliar e mexeu na boca do paciente. Depois, o paciente comentou que tinha sentido muito mais dor quando o professor mexeu do que quando a aluna estava fazendo a raspagem. Isso confirmou uma coisa que eu já vinha percebendo: os alunos que acompanhei sempre tiveram muito cuidado para não machucar o paciente, enquanto os professores, quando vinham avaliar, faziam os movimentos de forma mais rápida e com uma certa “agressividade”.",
"Entendo que o professor está ali para conferir o trabalho e muitas vezes tem pouco tempo, mas esse comentário do paciente me mostrou como faz diferença ter calma, avisar antes e perguntar se está doendo. A humanização que eu vi nesses atendimentos veio muito mais dos alunos do que dos professores.",
"Depois disso, a A. M. conversou com o paciente, perguntou se ele estava bem e se queria uma pausa antes de continuar. Essa atitude deixou ele mais tranquilo de novo. Nesse dia ficou muito claro para mim o quanto é importante perguntar ao longo da consulta se o paciente está bem ou se quer parar.")

add("Quarta-feira, 18 de novembro de 2026", "Box 9 – Estudante A. M. – Raspagem",
"Nesse dia continuei acompanhando a raspagem do paciente da A. M. Ela seguiu com o tratamento e, como nas outras vezes, explicou cada etapa e sempre perguntou se o paciente estava bem.",
"Nessa altura, o paciente já estava muito à vontade, tanto com ela quanto comigo. Nos intervalos, a gente teve boas conversas sobre vários assuntos, e eu senti que criamos um vínculo. Acho isso muito importante, porque o paciente se sente mais acolhido e chega mais tranquilo para o atendimento.",
"A estudante também aproveitou a consulta para reforçar como ele devia escovar os dentes e usar o fio dental, mostrando com calma e tirando as dúvidas dele. Eu continuei ajudando no que precisava, segurando o sugador e pegando os materiais.",
"Percebi que um bom atendimento não acontece em uma consulta só, ele vai sendo construído ao longo do tempo, com conversa, paciência e cuidado.")

add("Quarta-feira, 25 de novembro de 2026", "Box 9 – Estudante A. M. – Raspagem e encerramento",
"Na última quarta-feira de acompanhamento, acompanhei mais uma vez a raspagem do paciente da A. M. Ela manteve o mesmo cuidado de sempre, avisando cada passo, perguntando se estava doendo e respeitando as pausas que ele pedia.",
"No final, ela conversou com o paciente sobre a importância de continuar cuidando dos dentes em casa e de voltar para as consultas de manutenção. O paciente agradeceu pelo atendimento, e deu para ver o carinho e a confiança que ele tinha por ela e também por mim, depois de tantas semanas juntos.",
"Olhando para todo o semestre, ficou clara a diferença entre o primeiro dia, com um estudante mais fechado e que conversava pouco, e os outros dias, com estudantes que conversavam bastante comigo e com o paciente. Também me marcou a diferença entre o cuidado dos alunos e a forma mais brusca de alguns professores na hora de avaliar.",
"Essa experiência me ensinou que saber a técnica é essencial, mas que conversar, explicar, perguntar se o paciente está bem e se ele quer parar é o que torna o atendimento realmente humano. É esse tipo de cuidado que eu quero levar para a minha vida profissional.")

json.dump(D, open('textos.json','w'), ensure_ascii=False, indent=1)
