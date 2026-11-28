# Design de referência — preto e verde-lima

Aplicação estritamente visual da imagem fornecida pelo usuário: fundo #101010, cartões #171717, destaque #b6ff28, texto branco quente e cinzas neutros. Formas arredondadas, botões de ação em cápsula, perfil com aro tracejado, dias da semana com contorno fino e navegação inferior com indicador verde. Estrutura, rótulos, regras, armazenamento e lembretes preservados.

Tema escuro padrão para novas sessões; uma escolha explícita anterior pelo modo claro continua respeitada. Alternância claro/escuro continua nas configurações, com contraste adequado em cada paleta. A imagem guia cores e acabamento, sem copiar saldo, amigos, dias de sequência ou estatísticas fictícias.

A camada visual compartilhada é `src/app/reference-design.css`, os tokens ficam em `globals.css`. Web e pacote Android consomem os mesmos componentes e estilos. Sem mudanças na lógica de notificações nesta entrega.


Validação: 214 testes aprovados, lint e build Next.js aprovados; compilação Android debug e assinatura verificadas. APK versão 1.1-design, código 2. Navegador: tema claro/escuro, navegação Hoje/Semana, formulário de criação e larguras 320/390/1280 px. Nenhuma alteração nos dados do usuário durante essa verificação. Notificações permanecem com a implementação anterior; esta entrega não afirma corrigir a entrega de avisos no aparelho.

Prévia em `http://localhost:3000`, enquanto o servidor local estiver ativo. Artefato de teste: `artifacts/AppToDo-design-lima.apk`. A publicação web aplica apenas esta camada visual sobre a versão de produção existente. A adaptação Android e suas dependências permanecem separadas desta publicação.
