// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
module.exports = {
  name: 'ping',
  description: 'Check bot response',
  async execute(sock, msg, args) {
    await sock.sendMessage(msg.key.remoteJid, { text: 'pong!' }, { quoted: msg });
  },
}; 