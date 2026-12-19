# anflex-awards-frontend

Site do **Quiz Melhores do Ano** (ANFLEX AWARDS) em React + TypeScript (Vite): tela do apresentador, que fica
projetada, e tela do jogador, para celular ou computador. Conversa com o
[anflex-awards-backend](https://github.com/guilhermeFlorencio/anflex-awards-backend) por HTTP e WebSocket.

## Rodar em desenvolvimento

Com o backend rodando na porta 8080:

```bash
npm install
npm run dev        # http://localhost:5173 (repassa /api e /media para o backend)
```

Para o backend em outro endereço: `BACKEND_URL=http://outro-host:8080 npm run dev`.
Para testar no celular na mesma rede, abra `http://IP-DO-COMPUTADOR:5173`.

## Docker

A imagem compila o site e serve com nginx na porta 80. O nginx repassa `/api` (com WebSocket) e `/media` para o
endereço em `API_URL` (padrão `http://backend:8080`).

```bash
docker build -t anflex-awards-frontend .
docker run -p 80:80 -e API_URL=http://meu-backend:8080 anflex-awards-frontend
```

Para subir tudo junto (Postgres + backend + frontend), use o `docker-compose.yml` do anflex-awards-backend.

## Rotas

| Rota | Tela |
|---|---|
| `/` | escolher o quiz e criar sala, ou entrar com código |
| `/perguntas` | lista de quizzes e criação de um quiz novo (com senha) |
| `/perguntas/ID` | editor de perguntas do quiz |
| `/apresentador/CODIGO` | tela do apresentador (abre só no navegador que criou a sala) |
| `/jogar/CODIGO` | tela do jogador (link e QR code mostrados na sala) |

## Estrutura

```
src/pages/              Home, HostPage (apresentador), PlayerPage (jogador), QuizzesPage e QuizEditorPage
src/components/editor/  editor de perguntas: cartão da pergunta, envio de imagem, senha do quiz
src/components/host/    telas do apresentador: sala de espera, etapas da pergunta, controles, final
src/components/player/  telas do jogador: entrada, etapas da pergunta, resultado, final
src/components/         peças comuns: alternativas, cronômetro, revelação, ranking, pódio, estatísticas
src/hooks/              useGame (WebSocket com reconexão automática), useHostSounds e useStartRoom
src/lib/                API, sons (Web Audio, sem arquivos de áudio), formatação, cores das letras
nginx/                  configuração do nginx da imagem Docker
```

`npm run format` formata o código com Prettier.
