// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase, set, get, ref, update, remove } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCLkCQbhMGk8OOVxbNFRJc-S-7iWz_BT7g",
  authDomain: "testproject-51400.firebaseapp.com",
  projectId: "testproject-51400",
  storageBucket: "testproject-51400.firebasestorage.app",
  messagingSenderId: "549479909394",
  appId: "1:549479909394:web:0c0c7cdb4bdd91bcd9f0cb",
  measurementId: "G-JZK8TNZGWF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Function to add employee data
function addEmployee(empId, name, department, email) {
  set(ref(db, 'employees/' + empId), {
    name: name,
    department: department,
    email: email
  }).then(() => {
    console.log("Employee added successfully");
  }).catch((error) => {
    console.error("Error adding employee:", error);
  });
}
window.addEmployee = addEmployee;

// Function to view a specific employee's data
function viewEmployee(empId) {
  const empRef = ref(db, 'employees/' + empId);
  get(empRef).then((snapshot) => {
    if (snapshot.exists()) {
      console.log(snapshot.val());
    } else {
      console.log("No data found for Employee ID:", empId);
    }
  }).catch((error) => {
    console.error("Error reading employee data:", error);
  });
}
window.viewEmployee = viewEmployee;

// Function to update employee data
function updateEmployee(empId, newName, newDept, newEmail) {
  const empRef = ref(db, 'employees/' + empId);
  update(empRef, {
    name: newName,
    department: newDept,
    email: newEmail
  }).then(() => {
    console.log("Employee updated successfully");
  }).catch((error) => {
    console.error("Error updating employee:", error);
  });
}
window.updateEmployee = updateEmployee;

// Function to remove an employee
function removeEmployee(empId) {
  const empRef = ref(db, 'employees/' + empId);
  remove(empRef).then(() => {
    console.log("Employee removed successfully");
  }).catch((error) => {
    console.error("Error removing employee:", error);
  });
}
window.removeEmployee = removeEmployee;


