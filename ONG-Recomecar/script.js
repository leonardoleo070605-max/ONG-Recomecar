import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";


import { getFirestore, collection, addDoc } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";



// COLE AQUI O CÓDIGO DO FIREBASE

const firebaseConfig = {

  apiKey: "AIzaSyBd1PoMQd_7hi0R8hXit9rewC6VNgDlQs8",
  authDomain: "ong-recomecar-1a40c.firebaseapp.com",
  projectId: "ong-recomecar-1a40c",
  storageBucket: "ong-recomecar-1a40c.firebasestorage.app",
  messagingSenderId: "1031028572049",
  appId: "1:1031028572049:web:1e932c1f46f016f2716430"
}





const app = initializeApp(firebaseConfig);

const db = getFirestore(app);



const formulario = document.querySelector("#formulario");



formulario.addEventListener("submit", async function(event){


event.preventDefault();



let nome = document.querySelector("#nome").value;

let email = document.querySelector("#email").value;

let mensagem = document.querySelector("#mensagem").value;



await addDoc(collection(db,"mensagens"),{


nome: nome,

email: email,

mensagem: mensagem


});



alert("Mensagem salva com sucesso!");



formulario.reset();


});