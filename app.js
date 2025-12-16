<script type="module">
  // ===== استيراد Firebase modules =====
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
  import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";
  import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
  import { getFirestore, collection, addDoc, getDocs, query, where } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

  // ===== إعدادات Firebase =====
  const firebaseConfig = {
    apiKey: "AIzaSyDfAMu98PQb6DfMgi6roI3LjwAhrCdPZvQ",
    authDomain: "alandalous-b42be.firebaseapp.com",
    projectId: "alandalous-b42be",
    storageBucket: "alandalous-b42be.firebasestorage.app",
    messagingSenderId: "85740705960",
    appId: "1:85740705960:web:dafaa4affd1367890b4a9d",
    measurementId: "G-G4BNDZWN9W"
  };

  // ===== تهيئة Firebase =====
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app);
  const db = getFirestore(app);

  // ===== Authentication =====
  export function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
      .then(() => { window.location.href = "dashboard.html"; })
      .catch(err => { alert(err.message); });
  }

  export function logout() {
    return signOut(auth).then(() => { window.location.href = "index.html"; });
  }

  onAuthStateChanged(auth, (user) => {
    if(user && window.location.pathname.endsWith("index.html")) {
      window.location.href = "dashboard.html";
    }
    if(!user && !window.location.pathname.endsWith("index.html")) {
      window.location.href = "index.html";
    }
  });

  // ===== Firestore Functions =====
  export async function addClient(name, phone, address) {
    await addDoc(collection(db, "clients"), { name, phone, address });
    logEvent(analytics, "add_client", { client_name: name });
  }

  export async function addProduct(name, price, installments) {
    await addDoc(collection(db, "products"), { name, price, installments });
    logEvent(analytics, "add_product", { product_name: name });
  }

  export async function addPayment(clientId, amount, dueDate, status="pending") {
    await addDoc(collection(db, "payments"), { clientId, amount, dueDate, status });
    logEvent(analytics, "add_payment", { clientId });
  }

  export async function getClients() {
    const snapshot = await getDocs(collection(db, "clients"));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  export async function getProducts() {
    const snapshot = await getDocs(collection(db, "products"));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  export async function getPayments() {
    const snapshot = await getDocs(collection(db, "payments"));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  export async function getOverduePayments() {
    const today = new Date().toISOString().split("T")[0];
    const q = query(collection(db, "payments"), where("dueDate", "<", today), where("status", "==", "pending"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
</script>
