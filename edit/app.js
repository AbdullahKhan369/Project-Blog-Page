  const firebaseConfig = {
    apiKey: "AIzaSyAxWnbVV-ualhODV6-cNmNogBZ1tRebo5k",
    authDomain: "project-blog-f6f0b.firebaseapp.com",
    projectId: "project-blog-f6f0b",
    storageBucket: "project-blog-f6f0b.firebasestorage.app",
    messagingSenderId: "370906325747",
    appId: "1:370906325747:web:349eb4affd930401fd4d86"
  };

    // Initialize Firebase
    const app = firebase.initializeApp(firebaseConfig)
    const database = firebase.firestore()

    let title = document.getElementById("title")
    let description = document.getElementById("description")
    let savebtn = document.getElementById("add")
    let path = window.location.href

    const id = path.split("?")[1].split("=")[1]

    // const urlParams = new URLSearchParams(window.location.search);
  
    function updateblogOnnewpage(){
      const collectionRef = database.collection("blogs")
      collectionRef.doc(id).get().then((doc) => {
      title.value = doc.data().title
      description.value = doc.data().description
    }).catch((error)=>{
      alert(error)
    })
      };
    
updateblogOnnewpage()

savebtn.addEventListener("click", updateblog)

async function updateblog(){
  const collectionRef = await database.collection("blogs")
  collectionRef.doc(id).update({
    title: title.value,
    description: description.value
  }).then (()=>{
    alert("Blog Updated")
    location.href = "../index.html"

  }).catch((error)=>{
    alert(error)
  }) 
// location.href = "../index.html"
}