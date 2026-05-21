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
    let addBtn = document.getElementById("add")

    addBtn.addEventListener("click", addBlog)

    function addBlog(){
        const collectionRef = database.collection("blogs")
        collectionRef.add({
            title: title.value,
            description: description.value
        }).then(()=>{
            alert("Blog Added")
             location.href = "../index.html"
        }).catch((error)=>{
            alert(error)
        })

    }