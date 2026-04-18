importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

firebase.initializeApp({
    apiKey: "AIzaSyCNIsjSl60AlGmtmtC4H3uy5bQ_WCG2HV0",
    authDomain: "poats-dd25a.firebaseapp.com",
    projectId: "poats-dd25a",
    storageBucket: "poats-dd25a.firebasestorage.app",
    messagingSenderId: "804924221918",
    appId: "1:804924221918:web:2aeed317da8773e3fbd54f"
});

const messaging = firebase.messaging();

// Your M logo (Teal and Gold)
const mLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='48' fill='%230F4C5C'/%3E%3Ctext x='50' y='68' font-size='44' text-anchor='middle' fill='%23D4A017' font-weight='bold' font-family='Arial'%3EM%3C/text%3E%3C/svg%3E";

messaging.onBackgroundMessage((payload) => {
    self.registration.showNotification(payload.notification.title, {
        body: payload.notification.body,
        icon: mLogo,
        badge: mLogo
    });
});
      
