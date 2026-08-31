// Function to handle login validation
function login() {
    let id = document.getElementById("ID").value;
    let password = document.getElementById("PSWD").value;
    let cat = document.getElementById("selection").value;

    if (id === "John Doe" && password === "1234" && cat === "student") {
        window.location.href = "student.html";
    } 
    else if (id === "9999" && password === "9876" && cat === "teacher") {
        window.location.href = "teacher.html";
    } 
    else {
        alert("Wrong Credentials. Please try again.");
    }
}

// Functions to open and close the Registration Popup Modal
function openRegistration() {
    document.getElementById("registrationModal").style.display = "block";
}

function closeRegistration() {
    document.getElementById("registrationModal").style.display = "none";
}

// Optional: Close the modal if the user clicks anywhere outside of the modal box
window.onclick = function(event) {
    let modal = document.getElementById("registrationModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}