# Bot Base para WhatsApp (JavaScript)

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![whatsapp-web.js](https://img.shields.io/badge/whatsapp--web.js-v1.23-25D366?logo=whatsapp)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Uma estrutura inicial para criar um bot de chat para o WhatsApp, utilizando Node.js e a biblioteca `whatsapp-web.js`. Este bot se conecta a uma conta de WhatsApp via WhatsApp Web e responde a comandos simples.

## ⚠️ Aviso Importante

Este projeto utiliza uma API **não-oficial** que automatiza o WhatsApp Web. Seu uso pode ser instável e violar os Termos de Serviço do WhatsApp. Use por sua conta e risco, preferencialmente com um número de telefone dedicado para testes.

## ✨ Features

-   **Autenticação via QR Code:** Gera um QR code no terminal para autenticar a sessão.
-   **Sessão Persistente:** Salva os dados da sessão localmente para que você não precise escanear o QR code a cada inicialização.
-   **Comando de Exemplo:** Inclui um comando `!ping` que responde com `pong`.

## 📦 Instalação e Configuração

1.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd bot-whatsapp-base-js
    npm install
    ```

2.  Este bot não requer um arquivo `.env`, pois a autenticação é feita de forma interativa.

## ▶️ Como Executar

1.  **Inicie o bot:**
    ```bash
    node index.js
    ```

2.  **Autentique a sessão:**
    -   Um **QR code** aparecerá no seu terminal.
    -   Abra o WhatsApp no seu celular.
    -   Vá para **Configurações > Aparelhos conectados > Conectar um aparelho**.
    -   Escaneie o QR code exibido no terminal.

3.  **Aguarde a confirmação:**
    -   Após o escaneamento, o terminal exibirá a mensagem "Cliente conectado e pronto para uso!".

## ⚙️ Comandos para Testar

De qualquer outra conta de WhatsApp, envie uma mensagem para o número que você usou para autenticar o bot.
-   `!ping`

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.