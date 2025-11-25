import { initializeApp } from "https://www.gstatic.com/firebasejs/11.7.3/firebase-app.js";
import {
  getFirestore, collection, addDoc, getDocs, deleteDoc,
  updateDoc, doc, query, orderBy
} from "https://www.gstatic.com/firebasejs/11.7.3/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCp9t3RsE7rUw-NOGW1xuVohdCxXLG8cdU",
  authDomain: "cs0222420222.firebaseapp.com",
  projectId: "cs0222420222",
  storageBucket: "cs0222420222.firebasestorage.app",
  messagingSenderId: "770982316344",
  appId: "1:770982316344:web:f2f2f64ffb7d7d9cb559cd"
  

};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const reviewsRef = collection(db, "reviews");

window.addReview = async () => {
  const name = document.getElementById("Movie_Name").value;
  const rating = parseInt(document.getElementById("Rating").value);
  const director = document.getElementById("Director_name").value;
  const date = document.getElementById("Release_Date").value;

  if (!name || isNaN(rating) || !director || !date || rating < 0 || rating > 5) {
  alert("Please fill all fields correctly.");
  return;
}

  await addDoc(reviewsRef, { Movie_Name: name, Rating, Director_name, Release_date: date });
  loadReviews();
};

window.loadReviews = async () => {
  const sortField = document.getElementById("sortField").value;
  const q = query(reviewsRef, orderBy(sortField));
  const snapshot = await getDocs(q);

  const table = document.getElementById("reviewsTable");
  table.innerHTML = "";

  snapshot.forEach(docSnap => {
    const data = docSnap.data();
    const row = document.createElement("tr");

   row.innerHTML = `
  <td><input value="${data.Movie_Name}" onchange="updateField('${docSnap.id}', 'Movie_Name', this.value)" /></td>
  <td><input type="number" min="0" max="5" value="${data.Rating}" onchange="updateField('${docSnap.id}', 'Rating', this.value)" /></td>
  <td><input value="${data.Director_name}" onchange="updateField('${docSnap.id}', 'Director_name', this.value)" /></td>
  <td><input type="date" value="${data.Release_date}" onchange="updateField('${docSnap.id}', 'Release_date', this.value)" /></td>
  <td><button onclick="deleteReview('${docSnap.id}')">Delete</button></td>
`;

    table.appendChild(row);
  });
};

window.updateField = async (id, field, value) => {
  const ref = doc(db, "reviews", id);
  await updateDoc(ref, { [field]: field === "Rating" ? parseInt(value) : value });
};

window.deleteReview = async (id) => {
  if (confirm("Are you sure you want to delete this review?")) {
    await deleteDoc(doc(db, "reviews", id));
    loadReviews();
  }
};

loadReviews();