const firebaseConfig = {
  apiKey: "AIzaSyBjA_9gTjXdmgDi7j8K3I7JUUyq48RkGoI",
  authDomain: "vaulted-circle-434506-s7.firebaseapp.com",
  projectId: "vaulted-circle-434506-s7",
  storageBucket: "vaulted-circle-434506-s7.firebasestorage.app",
  messagingSenderId: "954668833032",
  appId: "1:954668833032:web:d4c4fbe7a75df312e6f4bd"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

if (document.getElementById("googleLogin")) {
  document.getElementById("googleLogin").onclick = () => {
    auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  };
}

auth.onAuthStateChanged(user => {
  if (!user && !location.pathname.includes("login")) {
    location.href = "login.html";
  }
  if (user && location.pathname.includes("login")) {
    location.href = "menu.html";
  }
  if (user && document.getElementById("userInfo")) {
    document.getElementById("userInfo").innerHTML =
      `<img src="${user.photoURL}" width="40"> ${user.displayName}`;
  }
});

function logout() {
  auth.signOut();
}
