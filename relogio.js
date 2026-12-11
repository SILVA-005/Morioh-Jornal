function atualizarRelogio() {

    const agora = new Date();

    const hora = String(agora.getHours()).padStart(2, '0');
    const minuto = String(agora.getMinutes()).padStart(2, '0');

    const data = agora.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    document.getElementById('horas').textContent = `${hora}:${minuto}`;

    document.getElementById('data').textContent = data;
}

atualizarRelogio();

setInterval(atualizarRelogio, 1000);