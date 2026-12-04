# -*- coding: utf-8 -*-
"""Roteiro da video aula: Lei do Pix Pensao (Lei 15.479/2026, art. 529-A do CPC).

Cada slide tem um tipo visual e uma lista de itens. Cada item tem o texto que
aparece na tela e o texto narrado (escrito por extenso para a voz sintetica
ler direito: numeros, siglas e artigos).

Base: artigo de Eduardo Augusto Salomao Cambi, IBDFAM, 30/07/2026.
"""

SLIDES = [
    # ------------------------------------------------------------ ABERTURA
    dict(type="title", section="Aula",
         title="Pix Pensão",
         subtitle="Lei nº 15.479/2026 e o novo art. 529-A do CPC",
         foot="Quando a pensão deixa de depender da boa vontade do devedor",
         say=["Olá! Seja muito bem-vindo a esta aula sobre a Lei do Pix Pensão, "
              "a Lei quinze mil, quatrocentos e setenta e nove, de dois mil e vinte e seis, "
              "que criou o artigo quinhentos e vinte e nove A do Código de Processo Civil.",
              "A aula é baseada no artigo do desembargador Eduardo Cambi, publicado pelo i bê dê fam. "
              "Vamos entender o problema que a lei resolve, como ela funciona passo a passo, "
              "ver exemplos práticos, aprender macetes para memorizar, "
              "e no final você vai testar o que aprendeu com um quiz."]),

    dict(type="bullets", section="Roteiro", title="O que você vai aprender",
         intro="Este é o nosso roteiro.",
         items=[
             ("O problema: por que a pensão atrasada é tão grave", "Primeiro, o problema: por que a pensão atrasada é tão grave."),
             ("Como era antes: prisão, penhora e desconto em folha", "Depois, como funcionava antes: prisão, penhora e desconto em folha."),
             ("O art. 529-A: transferência automática mensal", "Em seguida, o coração da aula: o artigo quinhentos e vinte e nove A, a transferência automática mensal."),
             ("E se não houver saldo? O passo a passo", "O que acontece se não houver saldo na conta."),
             ("Vacatio legis, perspectiva de gênero e críticas", "A vacatio legis, a perspectiva de gênero e as críticas à lei."),
             ("Revisão com macetes + quiz final", "E, por fim, uma revisão com todos os macetes e um quiz."),
         ]),

    # ------------------------------------------------------------ O PROBLEMA
    dict(type="bullets", section="1 · O problema", title="Pensão atrasada não é só dívida",
         intro="Vamos começar pelo problema. O autor faz uma afirmação forte: a inadimplência alimentar não é uma falha ocasional da justiça. É uma forma persistente de negar direitos fundamentais.",
         items=[
             ("Quando a pensão não chega, falta comida, remédio, escola, transporte, moradia",
              "Quando a pensão não é paga, falta comida, falta remédio, transporte, escola, moradia. Falta previsibilidade."),
             ("A mora atinge a dignidade, não só o patrimônio",
              "Por isso, a mora alimentar não atinge apenas o patrimônio de quem recebe. Ela atinge a dignidade de quem depende daquele dinheiro para viver."),
             ("Credor típico: uma criança, representada pela mãe",
              "E repare quem costuma ser o credor: na maioria das vezes, uma criança, representada pela mãe."),
             ("Antes: a mãe corria atrás todo mês. Agora: o sistema cobra",
              "Até agora, era essa mãe quem carregava sozinha o peso de correr atrás do pagamento todo mês. A nova lei muda o eixo: o próprio sistema passa a cobrar."),
         ]),

    dict(type="stats", section="1 · O problema", title="Os números do problema",
         intro="Os números mostram o tamanho disso. Atenção, porque eles podem cair em prova.",
         items=[
             ("1,5 milhão", "ações sobre alimentos em 2021\n(Justiça em Números 2022 · CNJ)",
              "Mais de um milhão e meio de ações relacionadas a alimentos em dois mil e vinte e um, segundo o relatório Justiça em Números, do cê ene jota. Um dos assuntos mais demandados da Justiça Estadual."),
             ("1,8 mil", "pessoas cumprindo mandado de\nprisão civil por pensão (BNMP)",
              "Mais de mil e oitocentas pessoas cumprindo mandado de prisão civil por pensão alimentícia, segundo o Banco Nacional de Mandados de Prisão."),
             ("11,3 milhões", "de mães solo no Brasil, com renda\n~40% menor (IBGE)",
              "Cerca de onze milhões e trezentas mil mães solo no Brasil, com rendimentos aproximadamente quarenta por cento menores do que os de pais com cônjuge."),
             ("69,9%", "de quem faz trabalho doméstico e de\ncuidado remunerado são mulheres negras (Ipea)",
              "E sessenta e nove vírgula nove por cento das pessoas que fazem trabalho doméstico e de cuidado remunerado são mulheres negras, segundo o Ipéa. Do total, noventa e três vírgula nove por cento eram mulheres."),
         ],
         outro="Um detalhe: a própria lei, no artigo terceiro, manda o cê ene jota coletar e divulgar estatísticas sobre essas ações, de forma anônima e respeitando a Lei Geral de Proteção de Dados."),

    dict(type="bullets", section="1 · O problema", title="A base na Constituição",
         intro="Por que o crédito alimentar tem proteção reforçada? Porque ele está ancorado na Constituição.",
         items=[
             ("Art. 229 — pais devem assistir, criar e educar os filhos", "Artigo duzentos e vinte e nove: os pais têm o dever de assistir, criar e educar os filhos menores. É o fundamento constitucional da obrigação alimentar."),
             ("Art. 226, § 7º — parentalidade responsável", "Artigo duzentos e vinte e seis, parágrafo sétimo: o princípio da parentalidade responsável."),
             ("Art. 227 — prioridade absoluta de crianças e adolescentes", "Artigo duzentos e vinte e sete: família, sociedade e Estado devem garantir, com prioridade absoluta, os direitos de crianças e adolescentes."),
             ("Art. 6º — alimentação é direito social", "Artigo sexto: a alimentação é um direito social fundamental."),
             ("Art. 5º, LXVII — prisão civil do devedor de alimentos", "E o artigo quinto, inciso sessenta e sete, admite, de forma excepcional, a prisão civil por dívida de alimentos voluntária e inescusável."),
         ]),

    dict(type="macete", section="Macete", title="A família mora nos “220”",
         big="226 planeja · 227 prioriza · 229 cria",
         items=[
             ("226 → planejamento familiar e parentalidade responsável", "Primeiro macete: a família na Constituição mora nos duzentos e vinte. O duzentos e vinte e seis planeja: é a parentalidade responsável."),
             ("227 → prioridade absoluta da criança", "O duzentos e vinte e sete prioriza: prioridade absoluta da criança e do adolescente."),
             ("229 → dever dos pais de criar, assistir e educar", "E o duzentos e vinte e nove cria: o dever dos pais de assistir, criar e educar. Planeja, prioriza, cria."),
         ]),

    dict(type="macete", section="Macete", title="As 5 dimensões da inadimplência",
         big="C · S · E · I · G",
         sub="“Cada Sem-pensão É Injustiça Grave”",
         intro="Para o autor, a inadimplência alimentar tem cinco dimensões. Para lembrar, use a frase: Cada Sem-pensão É Injustiça Grave. Cê, ésse, é, í, gê.",
         items=[
             ("Constitucional — viola direitos fundamentais", "Cê de constitucional: viola direitos fundamentais."),
             ("Social — joga o custo sobre famílias já vulneráveis", "Ésse de social: transfere custos para famílias que já são vulneráveis."),
             ("Econômica — o custo vai para quem tem menos renda e tempo", "É de econômica: desloca o custo do cuidado para quem tem menos renda e menos tempo."),
             ("Intergeracional — afeta infância, escola e saúde", "Í de intergeracional: afeta a infância, a escolaridade e a saúde."),
             ("de Gênero — recai sobre as mulheres que cuidam", "E gê de gênero: na maioria das famílias, a inadimplência do pai recai sobre a mulher responsável pelo cuidado diário."),
         ]),

    dict(type="bullets", section="1 · O problema", title="Cuidado, gênero e violência econômica",
         intro="Aqui entra um ponto central do artigo: a economia do cuidado.",
         items=[
             ("Dívida nos autos é número; fora deles é trabalho extra", "Nos autos, a dívida alimentar é só um número. Fora do processo, ela vira trabalho extra: alguém compra fiado, adia consulta, falta ao trabalho, pede ajuda, adoece. E esse alguém, quase sempre, é uma mulher."),
             ("Inadimplência pode ser estratégica: controle e punição", "Nem todo atraso é violência. Existe desemprego, doença, crise. Mas muitas vezes o não pagamento é estratégico: um instrumento de controle, retaliação e punição contra a mulher que terminou a relação."),
             ("Violência patrimonial e psicológica (Lei Maria da Penha)", "A Lei Maria da Penha reconhece a violência patrimonial, como a retenção de recursos econômicos, e a violência psicológica, como chantagem e manipulação. Deixar de pagar para obrigar a mulher a ceder ou reatar se aproxima disso."),
             ("Violência vicária: o filho usado para atingir a mãe", "E existe a violência vicária: o filho é usado como meio para atingir a mãe. A mensagem é clara: o rompimento terá um custo."),
         ]),

    # ------------------------------------------------------------ MODELO ANTIGO
    dict(type="bullets", section="2 · Como era antes", title="As ferramentas que já existiam no CPC",
         intro="Agora, vamos ver o que o Código de Processo Civil já oferecia antes da nova lei.",
         items=[
             ("Art. 528 — rito da prisão civil", "O artigo quinhentos e vinte e oito: o rito da prisão civil."),
             ("Art. 529 — desconto em folha de pagamento", "O artigo quinhentos e vinte e nove: o desconto em folha de pagamento."),
             ("Art. 523 — execução patrimonial (penhora)", "O artigo quinhentos e vinte e três: a execução patrimonial, com penhora."),
             ("Protesto da decisão judicial", "O protesto do pronunciamento judicial, que reforça a pressão indireta."),
             ("STJ admite combinar técnicas executivas", "E o ésse tê jota admite combinar técnicas executivas, desde que sem prejuízo ao devedor, respeitando o devido processo legal e evitando tumulto processual."),
         ]),

    dict(type="compare", section="2 · Como era antes", title="O limite do desconto em folha",
         intro="O problema é que o desconto em folha só funciona quando existe folha.",
         left=("Desconto em folha funciona", ["Empregado com carteira", "Servidor público", "Remuneração fácil de identificar"]),
         right=("Desconto em folha NÃO alcança", ["Autônomo e informal", "Motorista e entregador de aplicativo", "Profissional liberal e empresário individual", "Quem usa contas digitais e vários bancos", "Quem coloca bens em nome de terceiros"]),
         items=[
             ("", "Ele é eficaz para quem tem carteira assinada, é servidor público ou tem remuneração fácil de identificar."),
             ("", "Mas não alcança bem o autônomo, o informal, quem recebe por aplicativo, o profissional liberal, o empresário individual, quem espalha dinheiro em contas digitais e em vários bancos, ou quem usa terceiros. Para esses casos, a execução virava um trabalho artesanal e cansativo, repetido todo mês. A criança espera. A mãe insiste. O Judiciário repete atos."),
         ]),

    dict(type="macete", section="Macete", title="Os artigos vizinhos do CPC",
         big="528 prende · 529 desconta · 529-A automatiza",
         sub="o “A” é de Automático",
         items=[
             ("528 → Prisão civil", "Macete para não confundir os artigos vizinhos: quinhentos e vinte e oito prende."),
             ("529 → desconto em folha", "Quinhentos e vinte e nove desconta em folha."),
             ("529-A → transferência Automática mensal", "E quinhentos e vinte e nove A: o A é de Automático. É a transferência automática mensal, o Pix Pensão."),
             ("854 → indisponibilidade de ativos (bloqueio)", "Guarde também o oitocentos e cinquenta e quatro: é o regime da indisponibilidade de ativos financeiros, o famoso bloqueio, que o novo artigo usa quando falta saldo."),
         ]),

    # ------------------------------------------------------------ A LEI
    dict(type="bullets", section="3 · A nova lei", title="Lei 15.479/2026: o que é o art. 529-A",
         intro="Chegamos ao coração da aula. A Lei quinze mil, quatrocentos e setenta e nove, de vinte e nove de julho de dois mil e vinte e seis, inseriu no Código o artigo quinhentos e vinte e nove A.",
         items=[
             ("Quem pede: o exequente (credor de alimentos)", "Quem pede é o exequente, ou seja, o credor dos alimentos."),
             ("Quando: em qualquer fase do cumprimento de sentença", "Quando: em qualquer fase do cumprimento de sentença."),
             ("O quê: transferência automática mensal da pensão", "O quê: a transferência automática, mês a mês, do valor da prestação alimentícia."),
             ("Para onde: conta do credor ou do representante legal", "Para onde: para a conta do próprio credor ou do seu representante legal, por exemplo, a mãe."),
             ("O executado pode indicar uma conta preferencial para débito", "E o executado, o devedor, pode informar uma conta preferencial para o débito."),
             ("A ordem judicial passa a “conversar” com o sistema financeiro", "Resumindo: a ordem judicial passa a dialogar direto com o sistema financeiro. O pagamento deixa de depender da colaboração espontânea do devedor."),
         ]),

    dict(type="macete", section="Macete", title="O que a decisão judicial precisa conter",
         big="I · V · T · C · A · J · P · S",
         sub="“Isso Vale Todo Cuidado: A Justiça Protege o Sustento”",
         intro="A lei diz o que a decisão judicial deve conter. São oito elementos. Para memorizar, use a frase: Isso Vale Todo Cuidado: A Justiça Protege o Sustento.",
         items=[
             ("Identificação (dados das partes)", "Í de identificação: os dados de identificação."),
             ("Valor mensal", "Vê de valor mensal."),
             ("Tempo de duração", "Tê de tempo de duração."),
             ("Contas de débito e de crédito", "Cê de contas: a conta de débito e a de crédito."),
             ("Atualização (forma de atualizar)", "A de atualização: a forma de atualizar o valor."),
             ("Juros", "Jota de juros."),
             ("Periodicidade das informações", "Pê de periodicidade das informações que o banco vai prestar."),
             ("Saldo insuficiente: o que fazer", "E ésse de saldo insuficiente: quais providências tomar se não houver dinheiro na conta."),
         ]),

    dict(type="example", section="Exemplo prático 1", title="Ana, Pedro e o motorista de aplicativo",
         intro="Vamos a um exemplo para fixar.",
         items=[
             ("Pedro, 8 anos, tem pensão de R$ 800 fixada contra o pai, Carlos", "Pedro tem oito anos. A pensão dele foi fixada em oitocentos reais, a ser paga pelo pai, Carlos."),
             ("Carlos é motorista de aplicativo: não tem folha de pagamento", "Carlos é motorista de aplicativo. Não tem carteira assinada, então não existe folha para descontar."),
             ("ANTES: atraso → Ana cobra → nova execução → espera… todo mês", "Antes da lei: Carlos atrasa, Ana cobra, entra com execução, espera, e no mês seguinte tudo se repete."),
             ("AGORA: Ana requer o 529-A no cumprimento de sentença", "Agora: Ana pede, no cumprimento de sentença, a transferência automática do artigo quinhentos e vinte e nove A."),
             ("Todo dia 10, R$ 800 saem da conta de Carlos para a conta de Ana", "O juiz fixa, por exemplo, o dia dez. Todo dia dez, os oitocentos reais saem automaticamente da conta indicada de Carlos e caem na conta de Ana, como representante de Pedro."),
             ("O banco informa ao processo: valores, datas e juros", "E o banco informa periodicamente ao processo os valores, as datas e eventuais juros. Essas informações são juntadas aos autos. Ana não precisa mais provar todo mês que não recebeu."),
         ]),

    dict(type="flow", section="3 · A nova lei", title="E se não houver saldo na data?",
         intro="Agora, a pergunta mais importante: e se, no dia marcado, a conta estiver vazia? A lei traz um passo a passo.",
         items=[
             ("Sem saldo", "Banco comunica a autoridade supervisora do sistema financeiro",
              "Primeiro: o banco comunica a autoridade supervisora do sistema financeiro nacional."),
             ("TRAVA", "Ativos financeiros ficam indisponíveis — limite: valor atualizado da parcela em atraso",
              "Segundo, a trava: essa autoridade torna indisponíveis ativos financeiros do devedor, mas só até o limite do valor atualizado da prestação em atraso."),
             ("FALA", "O executado pode se manifestar (regime do art. 854)",
              "Terceiro, a fala: segue o regime do artigo oitocentos e cinquenta e quatro, e o executado pode se manifestar."),
             ("PENHORA", "Manifestação rejeitada ou não apresentada → vira penhora",
              "Quarto, a penhora: se a manifestação for rejeitada, ou se ele não se manifestar, a indisponibilidade se converte em penhora."),
             ("TRANSFERE", "Juiz determina a transferência em 24 horas",
              "Quinto: a juíza ou o juiz determina a transferência em vinte e quatro horas."),
             ("Plano B", "Bens insuficientes? Segue pelo art. 528 (prisão civil)",
              "E se os bens forem insuficientes, o exequente é ouvido e pode seguir pelo artigo quinhentos e vinte e oito, o da prisão civil."),
         ]),

    dict(type="macete", section="Macete", title="Faltou saldo? Lembre a sequência",
         big="Trava → Fala → Penhora → Transfere",
         sub="…e se não bastar: 528",
         items=[
             ("TRAVA: bloqueio limitado ao valor atrasado", "Macete da sequência: Trava, Fala, Penhora, Transfere. Trava: o bloqueio, limitado ao valor atrasado."),
             ("FALA: o devedor se manifesta (art. 854)", "Fala: o devedor tem a palavra."),
             ("PENHORA: se a defesa não convence", "Penhora: se a defesa não convence ou não vem."),
             ("TRANSFERE: em 24 horas", "Transfere: em vinte e quatro horas."),
             ("Não bastou? 528 — prisão civil", "E se não bastar, volta o velho conhecido: quinhentos e vinte e oito."),
         ]),

    dict(type="example", section="Exemplo prático 2", title="Dia 10 chegou… e a conta estava zerada",
         intro="Vamos ver o fluxo no exemplo de Carlos.",
         items=[
             ("Março: dia 10, a conta de Carlos está zerada", "Em março, no dia dez, a conta de Carlos está zerada. Ele passou a receber por outro banco digital."),
             ("O banco comunica a autoridade supervisora", "O banco não consegue transferir e comunica a autoridade supervisora."),
             ("Bloqueio em outro banco: até R$ 800 corrigidos", "Ativos de Carlos em outra instituição ficam indisponíveis, só até oitocentos reais, corrigidos. Não pode bloquear tudo."),
             ("Carlos alega que o dinheiro é impenhorável, sem provas", "Carlos se manifesta e alega, sem provas, que aquele dinheiro é impenhorável."),
             ("Alegação rejeitada → penhora → transferência em 24 h", "A alegação é rejeitada. O bloqueio vira penhora, e o juiz manda transferir em vinte e quatro horas para a conta de Ana."),
         ]),

    dict(type="example", section="Exemplo prático 3", title="O empresário individual",
         intro="Outro ponto que a lei deixa claro: o empresário individual.",
         items=[
             ("João é empresário individual, dono de uma oficina", "João é empresário individual, dono de uma oficina mecânica."),
             ("Ele diz: “o dinheiro da conta é da empresa, não meu”", "Ele tenta argumentar: o dinheiro da conta é da oficina, não é meu."),
             ("A lei alcança ativos do empresário individual…", "A lei responde: os ativos financeiros do empresário individual podem ser alcançados,"),
             ("…mesmo afetados à atividade empresarial", "mesmo que estejam afetados à atividade empresarial."),
             ("Limite: o valor atualizado da prestação em atraso", "Mas com o mesmo limite de sempre: o valor atualizado da prestação em atraso."),
         ]),

    dict(type="bullets", section="3 · A nova lei", title="Automação, sim. Sem controle judicial, não.",
         intro="Uma ideia que o autor faz questão de destacar: a lei automatiza, mas preserva garantias.",
         items=[
             ("O executado pode se manifestar; o exequente é ouvido", "O executado pode se manifestar e o exequente é ouvido. Há contraditório."),
             ("Não substitui a prisão civil nem a penhora tradicional", "O Pix Pensão não substitui a prisão civil nem a penhora tradicional. Ele se soma a elas."),
             ("Menos dramático que a prisão; mais estável que a cobrança manual", "É uma via menos dramática do que tirar a liberdade de alguém, e mais estável do que a cobrança manual."),
             ("Medida patrimonial, direta e recorrente — como a pensão", "É uma medida patrimonial, direta e recorrente, que combina com a natureza da pensão: uma obrigação que se renova todo mês."),
         ]),

    dict(type="macete", section="Pegadinha de prova", title="“Pix Pensão” é apelido",
         big="A lei NÃO obriga o uso do Pix",
         items=[
             ("O nome é popular, não técnico", "Atenção a esta pegadinha. Pix Pensão é um apelido popular, não um nome técnico."),
             ("A lei fala em “transferência automática”", "A lei fala em transferência automática. Ela não diz que a transferência será obrigatoriamente feita por Pix."),
             ("Na prática, o Pix tende a ser usado: instantâneo e capilar", "Na prática, a tendência é usar o Pix, porque é instantâneo e está em todo lugar."),
             ("A forma tecnológica depende de regulamentação", "Mas a forma tecnológica vai depender de regulamentação. Na prova: Pix é o apelido, não o método obrigatório."),
         ]),

    # ------------------------------------------------------------ VACATIO
    dict(type="bullets", section="4 · Vacatio legis", title="Por que a lei só vale depois de 1 ano?",
         intro="A lei tem vacatio legis de um ano. E isso não é um simples adiamento: é uma condição de segurança jurídica.",
         items=[
             ("Integrar Judiciário, Banco Central, bancos e sistemas processuais", "É preciso integrar o Poder Judiciário, o Banco Central, as instituições financeiras e os sistemas processuais."),
             ("Definir tecnologia, segurança, identificação de contas e correção de erros", "Será preciso definir a arquitetura tecnológica, a segurança cibernética, como identificar contas, como tratar saldo insuficiente, como corrigir erros e manter registros auditáveis."),
             ("Proteção de dados: LGPD no art. 196, parágrafo único, do CPC e art. 3º da lei", "A proteção de dados está expressa: a lei menciona a éle gê pê dê no novo parágrafo único do artigo cento e noventa e seis do Código e no artigo terceiro da própria lei."),
             ("Capacitar juízes, servidores, advogados, Defensoria e MP", "E será preciso capacitar magistrados, servidores, advogados, defensorias e Ministério Público."),
             ("Sem isso: desigualdade regional e mais litígios", "Sem regulamentação, capacitação e sistemas confiáveis, a promessa da automação pode gerar desigualdade entre regiões, insegurança e novos litígios."),
         ]),

    # ------------------------------------------------------------ GENERO
    dict(type="bullets", section="5 · Perspectiva de gênero", title="Devido processo legal com perspectiva de gênero",
         intro="Para o autor, este é o ponto decisivo. A lei não vai dar seus melhores resultados se for aplicada como uma ferramenta neutra dentro de um processo desigual.",
         items=[
             ("Garantias não podem ser lidas no abstrato", "Devido processo é contraditório, ampla defesa, motivação e segurança jurídica. Mas também é acesso efetivo à justiça e igualdade de verdade, não só no papel."),
             ("Resolução CNJ 492/2023: Protocolo de gênero é obrigatório", "A Resolução quatrocentos e noventa e dois, de dois mil e vinte e três, do cê ene jota, tornou obrigatório o Protocolo para Julgamento com Perspectiva de Gênero em todo o Judiciário."),
             ("Recomendação CNJ 168/2026: dever de devida diligência", "E a Recomendação cento e sessenta e oito, de dois mil e vinte e seis, criou o Estatuto da Magistratura Brasileira Interamericana e definiu a devida diligência judicial."),
             ("Base convencional: CEDAW, Belém do Pará, Corte IDH", "Há base também em tratados: a CEDAW, a Convenção de Belém do Pará e a jurisprudência da Corte Interamericana de Direitos Humanos."),
         ]),

    dict(type="questions", section="5 · Perspectiva de gênero", title="As perguntas da devida diligência",
         intro="Na prática, a devida diligência exige que o juiz faça perguntas concretas.",
         items=[
             ("Quem cuida diariamente?", "Quem cuida diariamente?"),
             ("Quem tem renda formal?", "Quem tem renda formal?"),
             ("Quem tem acesso às informações bancárias?", "Quem controla os documentos e tem acesso às informações bancárias?"),
             ("Quem suporta o risco do atraso?", "Quem suporta o risco do atraso?"),
             ("Quem perde trabalho e se endivida?", "Quem perde trabalho para resolver a falta de pagamento? Quem se endivida?"),
             ("Quem usa a criança como instrumento de pressão?", "E quem usa a criança como instrumento de pressão? Essas perguntas não quebram a imparcialidade. Elas qualificam a imparcialidade."),
         ]),

    dict(type="compare", section="Exemplo prático 4", title="Impossibilidade x inadimplência estratégica",
         intro="O juiz precisa saber distinguir duas situações bem diferentes.",
         left=("Impossibilidade real", ["Paulo perdeu o emprego e adoeceu", "Não tem contas nem bens", "Comprova a situação", "→ caso de revisão, não de punição"]),
         right=("Inadimplência estratégica", ["Marcos paga só quando a ex “colabora”", "Movimenta dinheiro em contas digitais", "Atrasa após ela iniciar nova relação", "→ controle e violência econômica"]),
         items=[
             ("", "De um lado, a impossibilidade real. Paulo perdeu o emprego, adoeceu, não tem contas nem bens, e comprova tudo isso. É caso de revisão da pensão, não de punição."),
             ("", "Do outro, a inadimplência estratégica. Marcos tem dinheiro circulando em contas digitais, mas só paga quando a ex faz o que ele quer, e passou a atrasar depois que ela começou um novo relacionamento. Aqui, o atraso é controle, é violência econômica. E é justamente nesse caso que a transferência automática faz toda a diferença."),
         ]),

    dict(type="bullets", section="5 · Perspectiva de gênero", title="Perspectiva de gênero não é arbitrariedade",
         intro="Cuidado para não exagerar na prova. A perspectiva de gênero não elimina as garantias do devedor. Ao contrário, ela exige decisões mais bem fundamentadas.",
         items=[
             ("Proporcionalidade e contraditório", "A Lei do Pix Pensão deve respeitar a proporcionalidade e o contraditório,"),
             ("Limites de valor e impenhorabilidades", "os limites de valor e as impenhorabilidades previstas em lei, quando aplicáveis,"),
             ("Proteção de dados e direito de impugnar", "a proteção de dados e a possibilidade de impugnação."),
             ("O que não pode: usar “garantias” para manter a pensão sem efeito", "O que ela não permite é usar a invocação genérica de garantias para manter a pensão sem efetividade."),
         ]),

    # ------------------------------------------------------------ CRITICAS
    dict(type="bullets", section="6 · Críticas", title="Aprovação crítica: o que ainda vai gerar debate",
         intro="O autor faz uma aprovação crítica da lei. Aprovação, porque a técnica combina com a urgência da pensão e com a realidade financeira digital. Crítica, porque a efetividade depende de regulamentação e de sensibilidade judicial. Veja as controvérsias que devem surgir.",
         items=[
             ("Contas conjuntas e múltiplas contas", "Contas conjuntas e múltiplas contas."),
             ("Valores impenhoráveis e atividade empresarial", "Valores de natureza impenhorável e atividade empresarial."),
             ("Erro operacional, segredo de justiça e dados", "Erro operacional, segredo de justiça e proteção de dados."),
             ("Alcance em títulos extrajudiciais", "E o alcance da ordem nos títulos extrajudiciais."),
             ("Risco de aplicação desigual entre tribunais; STJ deve uniformizar", "Há ainda o risco de aplicação desigual entre tribunais com mais ou menos tecnologia. E o ésse tê jota provavelmente vai ter que definir os limites da medida, sua relação com o artigo oitocentos e cinquenta e quatro e com a prisão civil."),
         ]),

    dict(type="quote", section="Conclusão", title="Mudança de paradigma",
         quote="Em matéria de alimentos, justiça tardia é, quase sempre, justiça negada.",
         items=[
             ("", "Para concluir. A Lei do Pix Pensão é uma mudança de paradigma. A pensão deixa de depender da memória, da boa vontade ou da conveniência do devedor, e passa a ser tratada como obrigação periódica, essencial e tecnicamente executável."),
             ("", "Mas a tecnologia, sozinha, não faz justiça. A automação apenas acelera o que o Direito compreende. Se o Judiciário enxergar a inadimplência como problema constitucional, social, econômico, intergeracional e de gênero, a lei vira instrumento de direitos humanos. Como diz o autor: em matéria de alimentos, justiça tardia é, quase sempre, justiça negada."),
         ]),

    # ------------------------------------------------------------ REVISAO
    dict(type="bullets", section="Revisão relâmpago", title="Todos os macetes em 1 minuto",
         intro="Antes do quiz, uma revisão relâmpago com todos os macetes.",
         items=[
             ("226 planeja · 227 prioriza · 229 cria", "Família na Constituição: duzentos e vinte e seis planeja, duzentos e vinte e sete prioriza, duzentos e vinte e nove cria."),
             ("C-S-E-I-G: Cada Sem-pensão É Injustiça Grave", "As cinco dimensões: Cada Sem-pensão É Injustiça Grave."),
             ("528 prende · 529 desconta · 529-A Automatiza", "Quinhentos e vinte e oito prende, quinhentos e vinte e nove desconta, quinhentos e vinte e nove A automatiza."),
             ("Decisão: Isso Vale Todo Cuidado: A Justiça Protege o Sustento", "Conteúdo da decisão: Isso Vale Todo Cuidado: A Justiça Protege o Sustento."),
             ("Sem saldo: Trava → Fala → Penhora → Transfere (24 h) → 528", "Sem saldo: Trava, Fala, Penhora, Transfere em vinte e quatro horas, e se não bastar, quinhentos e vinte e oito."),
             ("Pix é apelido · vacatio de 1 ano · LGPD expressa", "E não esqueça: Pix é apelido, a vacatio é de um ano, e a éle gê pê dê está expressa na lei."),
         ]),

    dict(type="title", section="Quiz", title="Hora do quiz!",
         subtitle="10 perguntas · pense antes da resposta aparecer",
         foot="Pause o vídeo se precisar de mais tempo",
         say=["Agora é com você! São dez perguntas. Depois de cada uma, você terá alguns segundos para pensar antes da resposta aparecer. Se precisar de mais tempo, é só pausar o vídeo. Vamos lá!"]),
]

QUIZ = [
    dict(q="Em qual artigo do CPC a Lei 15.479/2026 colocou o “Pix Pensão”?",
         say_q="Pergunta um. Em qual artigo do Código de Processo Civil a Lei quinze mil, quatrocentos e setenta e nove colocou o Pix Pensão?",
         opts=["Art. 528", "Art. 529", "Art. 529-A", "Art. 854"],
         say_opts=["Artigo quinhentos e vinte e oito.", "Artigo quinhentos e vinte e nove.", "Artigo quinhentos e vinte e nove A.", "Artigo oitocentos e cinquenta e quatro."],
         ans=2, exp="529-A: o “A” é de Automático. 528 prende, 529 desconta.",
         say_exp="Resposta: letra cê, artigo quinhentos e vinte e nove A. Lembre: o A é de automático. Quinhentos e vinte e oito prende, quinhentos e vinte e nove desconta."),
    dict(q="Quem pode pedir a transferência automática, e quando?",
         say_q="Pergunta dois. Quem pode pedir a transferência automática, e em que momento?",
         opts=["Só o juiz, de ofício, na sentença", "O exequente, em qualquer fase do cumprimento de sentença", "Apenas o Ministério Público", "O devedor, depois de ser preso"],
         say_opts=["Só o juiz, de ofício, na sentença.", "O exequente, em qualquer fase do cumprimento de sentença.", "Apenas o Ministério Público.", "O devedor, depois de ser preso."],
         ans=1, exp="O exequente requer, em qualquer fase do cumprimento de sentença.",
         say_exp="Resposta: letra bê. O exequente pode requerer em qualquer fase do cumprimento de sentença."),
    dict(q="Verdadeiro ou falso: a lei obriga que a transferência seja feita por Pix.",
         say_q="Pergunta três. Verdadeiro ou falso: a lei obriga que a transferência seja feita por Pix.",
         opts=["Verdadeiro", "Falso"],
         say_opts=["Verdadeiro.", "Falso."],
         ans=1, exp="Falso. “Pix Pensão” é apelido; a forma tecnológica depende de regulamentação.",
         say_exp="Resposta: falso. Pix Pensão é apelido popular. A lei fala em transferência automática, e a forma tecnológica depende de regulamentação."),
    dict(q="No dia da transferência não há saldo. O que acontece primeiro?",
         say_q="Pergunta quatro. No dia da transferência não há saldo na conta. O que acontece primeiro?",
         opts=["Prisão imediata do devedor", "O banco comunica a autoridade supervisora, que torna ativos indisponíveis até o valor em atraso", "O processo é arquivado", "O credor perde a parcela do mês"],
         say_opts=["Prisão imediata do devedor.", "O banco comunica a autoridade supervisora, que torna ativos indisponíveis até o valor em atraso.", "O processo é arquivado.", "O credor perde a parcela do mês."],
         ans=1, exp="Trava: indisponibilidade limitada ao valor atualizado da prestação em atraso.",
         say_exp="Resposta: letra bê. É a trava: a autoridade supervisora torna os ativos indisponíveis, limitada ao valor atualizado da prestação em atraso. A prisão só vem depois, como plano B."),
    dict(q="Rejeitada a manifestação do executado, em quanto tempo o juiz determina a transferência?",
         say_q="Pergunta cinco. Rejeitada a manifestação do executado, a indisponibilidade vira penhora. Em quanto tempo o juiz determina a transferência?",
         opts=["24 horas", "5 dias", "15 dias", "30 dias"],
         say_opts=["Vinte e quatro horas.", "Cinco dias.", "Quinze dias.", "Trinta dias."],
         ans=0, exp="24 horas. Trava → Fala → Penhora → Transfere.",
         say_exp="Resposta: letra a, vinte e quatro horas. Trava, Fala, Penhora, Transfere."),
    dict(q="Qual é a vacatio legis da Lei 15.479/2026?",
         say_q="Pergunta seis. Qual é a vacatio legis da Lei do Pix Pensão?",
         opts=["Vigência imediata", "45 dias", "180 dias", "1 ano"],
         say_opts=["Vigência imediata.", "Quarenta e cinco dias.", "Cento e oitenta dias.", "Um ano."],
         ans=3, exp="1 ano: tempo para integrar Judiciário, Banco Central e bancos, com segurança e LGPD.",
         say_exp="Resposta: letra dê, um ano. Tempo necessário para integrar Judiciário, Banco Central e bancos, com segurança e proteção de dados."),
    dict(q="Ativos do empresário individual ligados à empresa podem ser alcançados?",
         say_q="Pergunta sete. Os ativos financeiros do empresário individual, ligados à atividade da empresa, podem ser alcançados?",
         opts=["Não, nunca", "Sim, sem qualquer limite", "Sim, limitado ao valor atualizado da prestação em atraso", "Só com autorização do devedor"],
         say_opts=["Não, nunca.", "Sim, sem qualquer limite.", "Sim, limitado ao valor atualizado da prestação em atraso.", "Só com autorização do devedor."],
         ans=2, exp="Sim, mesmo afetados à atividade empresarial — com o mesmo limite de valor.",
         say_exp="Resposta: letra cê. Sim, mesmo afetados à atividade empresarial, mas sempre limitado ao valor atualizado da prestação em atraso."),
    dict(q="A perspectiva de gênero elimina as garantias do executado?",
         say_q="Pergunta oito. A perspectiva de gênero elimina as garantias do executado?",
         opts=["Sim, a proteção da criança vem antes de tudo", "Não: exige decisões mais bem fundamentadas, com contraditório e proporcionalidade", "Sim, mas só nos casos de violência doméstica", "Não se aplica à execução de alimentos"],
         say_opts=["Sim, a proteção da criança vem antes de tudo.", "Não: exige decisões mais bem fundamentadas, com contraditório e proporcionalidade.", "Sim, mas só nos casos de violência doméstica.", "Não se aplica à execução de alimentos."],
         ans=1, exp="Não. Ela qualifica a imparcialidade; só não admite garantias genéricas para manter a ineficácia.",
         say_exp="Resposta: letra bê. A perspectiva de gênero não é arbitrariedade. Ela exige decisões mais bem fundamentadas. O que não se admite é usar garantias genéricas para manter a pensão sem efeito."),
    dict(q="Qual norma tornou obrigatório o Protocolo para Julgamento com Perspectiva de Gênero?",
         say_q="Pergunta nove. Qual norma tornou obrigatório o Protocolo para Julgamento com Perspectiva de Gênero?",
         opts=["Lei Maria da Penha", "Resolução CNJ nº 492/2023", "Recomendação CNJ nº 168/2026", "Lei 15.479/2026"],
         say_opts=["A Lei Maria da Penha.", "A Resolução do cê ene jota quatrocentos e noventa e dois, de dois mil e vinte e três.", "A Recomendação do cê ene jota cento e sessenta e oito, de dois mil e vinte e seis.", "A Lei quinze mil, quatrocentos e setenta e nove."],
         ans=1, exp="Resolução 492/2023 obriga. A Recomendação 168/2026 aprofunda (devida diligência).",
         say_exp="Resposta: letra bê, a Resolução quatrocentos e noventa e dois de dois mil e vinte e três. Macete: a Resolução obriga; a Recomendação cento e sessenta e oito aprofunda, com a devida diligência judicial."),
    dict(q="Caso: o devedor é dentista autônomo e atrasa todo mês. Qual técnica o artigo aponta como a mais adequada?",
         say_q="Pergunta dez, um caso prático. O devedor é dentista autônomo, sem vínculo de emprego, e atrasa a pensão todo mês. Qual técnica o artigo aponta como a mais adequada para esse perfil?",
         opts=["Desconto em folha (art. 529)", "Transferência automática mensal (art. 529-A)", "Apenas a prisão civil (art. 528)", "Nenhuma: só resta esperar"],
         say_opts=["Desconto em folha, artigo quinhentos e vinte e nove.", "Transferência automática mensal, artigo quinhentos e vinte e nove A.", "Apenas a prisão civil, artigo quinhentos e vinte e oito.", "Nenhuma, só resta esperar."],
         ans=1, exp="Sem folha, não há desconto em folha. O 529-A alcança profissionais liberais e autônomos.",
         say_exp="Resposta: letra bê. Profissional liberal não tem folha de pagamento, então o desconto em folha não funciona. A transferência automática do quinhentos e vinte e nove A foi pensada exatamente para esse perfil."),
]

CLOSING = dict(type="title", section="Fim",
               title="Parabéns!",
               subtitle="Você concluiu a aula sobre o Pix Pensão",
               foot="Fonte: CAMBI, E. A. S. “Pix Pensão…”, IBDFAM, 30/07/2026 · Lei nº 15.479/2026",
               say=["E chegamos ao fim. Parabéns! Conte quantas perguntas você acertou. Se errou alguma, volte ao trecho do macete correspondente e reveja.",
                    "Lembre-se da ideia central: a pensão alimentícia não é favor. É direito fundamental. E com o artigo quinhentos e vinte e nove A, ela deixa de depender da boa vontade do devedor. Bons estudos e até a próxima!"])
