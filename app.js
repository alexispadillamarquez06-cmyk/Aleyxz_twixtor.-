// ATENCIÓN: Pega aquí la configuración que te da Firebase (es pública, no hay problema)
const firebaseConfig = {
    apiKey: "TU_API_KEY",
    authDomain: "TU_PROYECTO.firebaseapp.com",
    projectId: "TU_PROYECTO",
    storageBucket: "TU_PROYECTO.appspot.com",
    messagingSenderId: "TUS_NUMEROS",
    appId: "TU_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const galeria = document.getElementById('galeria');

// Escuchar cambios en tiempo real
db.collection('aleyxz_twixtors').orderBy('fecha', 'desc').onSnapshot((snapshot) => {
    if (snapshot.empty) {
        galeria.innerHTML = '<h2 style="text-align:center; grid-column: 1/-1; color:#555;">No hay twixtors subidos aún.</h2>';
        return;
    }
    
    let html = '';
    snapshot.forEach((doc) => {
        const t = doc.data();
        html += `
        <div class="video-card">
            <img src="${t.miniatura}" alt="${t.titulo}" class="miniatura">
            <div class="video-info">
                <div class="video-title">${t.titulo}</div>
                <a href="${t.link}" target="_blank" class="btn-descargar">VER / DESCARGAR</a>
            </div>
        </div>`;
    });
    
    galeria.innerHTML = html;
});
