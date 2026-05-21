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

 
    let blogWrapper = document.getElementById('blog-wrapper')
    let addButton = document.getElementById('add-blog')
    
    function changeLoc(){
      location.href = "add/index.html"
    }

    addButton.addEventListener("click", changeLoc)

    async function getblogs(){
      const collectionRef = database.collection("blogs")
      const queryofCollection = await collectionRef.get()
      queryofCollection.forEach(doc => {
        const blogData = {
          ...doc.data(),
          id: doc.id
        }
        blogDisplayer(blogData)
       
      });
     
    }
    // getblogs()
    // console.log(getblogs())

    function blogDisplayer ({id, description,title}){
      const html = `<div class='blog' id=${id}>
    <h2>${title}</h2>
    <p>${description}</p>
    <button onclick='deleteBlog("${id}")'>Delete</button>
    <button onclick='editController("${id}")'>Edit</button>
    </div>`
    blogWrapper.innerHTML += html;
 console.log(id)
    }
   getblogs()

   function editController(id){
    location.href = `edit/index.html?id=${id}`;
   }
    function deleteBlog(id){
      const collectionRef = database.collection("blogs")
      collectionRef.doc(id).delete().then(()=>{
        alert("Blog Deleted")
        location.reload()
      }).catch((error)=>{
        alert(error)
      })
    }
