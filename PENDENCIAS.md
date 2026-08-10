# O que falta preencher

Lista do que precisa ser completado antes de enviar o link para um recrutador.
Tudo que está marcado com `INSERIR_` ou `EDITAR` aparece sinalizado na própria página.

## 1. Obrigatório antes de publicar

`src/data/site.ts`

- [ ] `email` — e-mail profissional (hoje: `INSERIR_EMAIL_PROFISSIONAL`)
- [ ] `linkedin` — URL completa do perfil
- [ ] `github` — URL completa do perfil
- [ ] `githubUser` — apenas o nome de usuário, para a integração com a API
- [ ] `currentTerm` — semestre atual na FIAP (ex.: `'2º semestre'`)
- [ ] `siteUrl` — URL final, depois do deploy

`public/`

- [ ] Substituir `Felipe_Santos_Curriculo.pdf` pelo currículo real (mesmo nome de arquivo)

`index.html`

- [ ] Substituir `INSERIR_URL_DO_SITE` na URL canônica e nas tags Open Graph

## 2. Links dos projetos

`src/data/projects.ts` e `src/data/repos.ts` — enquanto os links não forem preenchidos, os botões aparecem desabilitados em vez de quebrados.

- [ ] VagaRadar — repositório e demonstração
- [ ] API REST com Java e Spring Boot — repositório
- [ ] Esteira separadora automatizada — repositório e vídeo/demonstração, se houver
- [ ] APR Digital — repositório
- [ ] Bolão da Copa — repositório e demonstração

## 3. Conteúdo a revisar

### API REST com Java e Spring Boot (`draft: true`)

- [ ] `problem`, `solution`, `context`, `objective` — qual problema a API resolve
- [ ] `role` — o que você fez, e o que foi feito em equipe, se aplicável
- [ ] `challenges[0]` — um desafio técnico real e como foi resolvido
- [ ] `results` — o que ficou funcionando (sem inventar números)
- [ ] Conferir se a lista de `tech` corresponde ao que o projeto realmente usa

### APR Digital (`draft: true`)

- [ ] `features` — quais funcionalidades já existem de fato
- [ ] `role` — o que está construído e o que ainda é planejamento
- [ ] `challenges[1]` — outro desafio real
- [ ] `results` — estágio atual do protótipo

### Bolão da Copa

- [ ] Confirmar se o projeto tem qualidade visual e técnica para ser exibido. Se não tiver, apague o objeto inteiro em `src/data/projects.ts` — quatro projetos bem apresentados valem mais do que cinco desiguais.

## 4. Experiência e formação

`src/data/experience.ts`

- [ ] `period` do Jovem Aprendiz na Usina São Martinho (hoje: `EDITAR_PERIODO`)
- [ ] Revisar as responsabilidades para que reflitam exatamente o que você fez, mantendo as descrições genéricas

`src/data/education.ts`

- [ ] Conferir as disciplinas e conteúdos listados

## 5. Competências

`src/data/skills.ts`

- [ ] Revisar cada `level`. O nível `projeto` deve valer só para o que você já usou em algo concreto — é o campo mais fácil de ser questionado numa entrevista técnica.

## 6. Opcional

- [ ] `phone` em `src/data/site.ts` (se ficar como placeholder, não aparece na página)
- [ ] `photo` em `src/data/site.ts`, caso queira usar uma foto
- [ ] Prints reais dos projetos em `public/`, informados no campo `image` de cada projeto
- [ ] `og-image.png` personalizada (1200x630) — a atual é um marcador gerado
- [ ] Endpoint do formulário em `.env` (`VITE_CONTACT_ENDPOINT`)

## 7. Conferência final

- [ ] Abrir a página no celular e no desktop
- [ ] Testar todos os links (nenhum deve abrir em branco)
- [ ] Testar o download do currículo
- [ ] Testar o formulário de contato
- [ ] Navegar a página inteira usando só o teclado (Tab, Enter, Esc)
- [ ] Rodar o Lighthouse no Chrome e conferir as quatro categorias
- [ ] Compartilhar o link em uma conversa do LinkedIn e ver se a prévia aparece correta
