let isPremium = false; // Mantenido por consistencia, aunque no se usa

function updateStatus() {
    const statusElement = document.getElementById('status');
    const detectorButton = document.getElementById('detectorButton');
    const mensajeRegistro = document.getElementById('mensajeRegistro');
    const reescribirBtn = document.getElementById('reescribirBtn');
    const resumirBtn = document.getElementById('resumirBtn');
    statusElement.textContent = 'Estado: Gratuito';
    const canUse = checkUsage();
    detectorButton.disabled = !canUse;
    detectorButton.textContent = canUse ? 'Detectar texto' : 'Detectar texto (Límite alcanzado)';
    if (!canUse) {
        mensajeRegistro.style.display = 'block';
        reescribirBtn.style.display = 'none';
        resumirBtn.style.display = 'none';
    } else {
        mensajeRegistro.style.display = 'none';
        reescribirBtn.style.display = 'inline-block';
        resumirBtn.style.display = 'inline-block';
    }
}

function checkUsage() {
    const now = new Date();
    const today = now.toDateString();
    let usage = JSON.parse(localStorage.getItem('usage')) || { date: '', count: 0 };
    if (usage.date !== today) {
        usage = { date: today, count: 0 };
    }
    if (usage.count >= 20) {
        return false;
    }
    usage.count += 1;
    localStorage.setItem('usage', JSON.stringify(usage));

    // Mostrar ventana emergente en el intento 12
    if (usage.count === 12) {
        showRegistrationPrompt();
    }
    return usage.count <= 20;
}

function showRegistrationPrompt() {
    if (confirm('Has alcanzado el intento 12. Regístrate o inicia sesión para continuar usando el detector. ¿Deseas registrarte?')) {
        window.location.href = 'registro.html';
    } else if (confirm('¿Deseas iniciar sesión en su lugar?')) {
        window.location.href = 'inicio-sesion.html';
    }
}

function detectarIA() {
    if (!checkUsage()) return;
    const texto = document.getElementById('texto').value;
    if (texto.trim() === '') {
        document.getElementById('resultado').textContent = 'Por favor, ingrese un texto para analizar.';
        return;
    }
    const resultado = Math.random() > 0.5 ? 'Texto probablemente generado por IA' : 'Texto probablemente escrito por humano';
    document.getElementById('resultado').textContent = `Resultado: ${resultado} (Simulación)`;
}

function reescribirTexto() {
    if (!checkUsage()) return;
    const texto = document.getElementById('texto').value;
    if (texto.trim() === '') {
        document.getElementById('nuevoTexto').textContent = 'No hay texto para reescribir.';
        return;
    }
    const nuevoTexto = texto.split(' ').map(word => word + ' reescrito').join(' ');
    document.getElementById('nuevoTexto').textContent = nuevoTexto;
}

function copiarTexto() {
    const nuevoTexto = document.getElementById('nuevoTexto').textContent;
    if (nuevoTexto && nuevoTexto.trim() !== '') {
        navigator.clipboard.writeText(nuevoTexto).then(() => {
            const mensajeCopiado = document.getElementById('mensajeCopiado');
            mensajeCopiado.style.display = 'block';
            setTimeout(() => mensajeCopiado.style.display = 'none', 2000);
        });
    }
}

function resumirTexto() {
    if (!checkUsage()) return;
    const texto = document.getElementById('texto').value;
    if (texto.trim() === '') {
        document.getElementById('nuevoTexto').textContent = 'No hay texto para resumir.';
        return;
    }
    const palabras = texto.split(' ');
    const resumen = palabras.slice(0, Math.max(5, Math.floor(palabras.length / 2))).join(' ');
    document.getElementById('nuevoTexto').textContent = resumen + '...';
}

// Cargar estado inicial
updateStatus();