/* ==========================================================================
   CONTROLE DO BANNER DE COOKIES (LGPD)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function() {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptCookies');
    const rejectBtn = document.getElementById('rejectCookies');

    if (!cookieBanner) return;

    // Verifica se o utilizador já tomou uma decisão anterior
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
        cookieBanner.style.display = 'block';
    } else {
        cookieBanner.style.display = 'none';
    }

    // Ação do botão Aceitar
    if (acceptBtn) {
        acceptBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'accepted');
            cookieBanner.style.display = 'none';
        });
    }

    // Ação do botão Recusar
    if (rejectBtn) {
        rejectBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'rejected');
            cookieBanner.style.display = 'none';
        });
    }
});
