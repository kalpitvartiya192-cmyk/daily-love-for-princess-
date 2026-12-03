importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDpjsPAI0AxRh3csBoMAbRdX9T1wxWnZ4o",
  authDomain: "kalpit-89068.firebaseapp.com",
  projectId: "kalpit-89068",
  storageBucket: "kalpit-89068.firebasestorage.app",
  messagingSenderId: "68576280878",
  appId: "1:68576280878:web:785f80da291dbb217d7abf",
  measurementId: "G-HQMD7JVCRW"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "My Princess ❤️";
  const options = {
    body: payload.notification?.body || "You are loved every day! 💌",
    icon: "/daily-love-for-princess-/icon.png"
  };

  self.registration.showNotification(title, options);
});
