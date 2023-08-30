const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

console.log('Iniciando o cliente de WhatsApp...');

// Usamos 'LocalAuth' para salvar a sessão e não precisar escanear o QR code toda vez.
// A sessão será salva na pasta '.wwebjs_auth'.
const client = new Client({
    authStrategy: new LocalAuth()
});

// Evento disparado quando o QR code é gerado.
client.on('qr', qr => {
    console.log('------------------------------------------------');
    console.log('QR Code Recebido! Escaneie com seu celular:');
    // Gera o QR code diretamente no terminal.
    qrcode.generate(qr, { small: true });
    console.log('------------------------------------------------');
});

// Evento disparado quando o cliente está autenticado e pronto para uso.
client.on('ready', () => {
    console.log('✅ Cliente conectado e pronto para uso!');
    console.log('------------------------------------------------');
});

// Evento disparado para cada nova mensagem recebida.
client.on('message', message => {
    console.log(`Mensagem recebida de ${message.from}: ${message.body}`);

    // Lógica simples de comando.
    if (message.body.toLowerCase() === '!ping') {
        // .reply() responde à mensagem original.
        message.reply('pong');
        console.log(`Respondido 'pong' para ${message.from}`);
    }
});

// Inicia o cliente.
client.initialize();