
let photoData = "";

document.getElementById("photo").addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image!");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        photoData = e.target.result;
        document.getElementById("cPhoto").src = photoData;
    };

    reader.readAsDataURL(file);
});

function generateCard() {

    const college = document.getElementById("college").value.trim();
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const course = document.getElementById("course").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!college || !name || !roll || !course || !email || !phone) {
        alert("Please fill all details!");
        return;
    }

    if (!photoData) {
        alert("Please upload student photo!");
        return;
    }

    document.getElementById("cCollege").textContent = college;
    document.getElementById("cName").textContent = name;
    document.getElementById("cRoll").textContent = roll;
    document.getElementById("cCourse").textContent = course;
    document.getElementById("cEmail").textContent = email;
    document.getElementById("cPhone").textContent = phone;

    alert("ID Card Generated Successfully!");
}

function downloadCard() {

    const card = document.getElementById("idCard");

    html2canvas(card, {
        scale: 3,
        useCORS: true
    }).then(function(canvas) {

        const link = document.createElement("a");

        link.download = "Student-ID-Card.png";
        link.href = canvas.toDataURL("image/png");

        link.click();

    }).catch(function() {
        alert("Download failed. Please try again.");
    });
}
