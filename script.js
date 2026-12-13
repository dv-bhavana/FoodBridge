
function showMessage() {
    alert("Food donation registration will be available soon!");
}

// Display current year if the element exists
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Handle food donation form
const donationForm = document.getElementById("donationForm");

if (donationForm) {
    donationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const formData = new FormData(this);

        const donation = {
            donor: formData.get("donor"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            donorType: formData.get("donorType"),
            food: formData.get("food"),
            quantity: formData.get("quantity"),
            address: formData.get("address"),
            time: formData.get("time")
        };

        let donations = JSON.parse(
            localStorage.getItem("foodDonations") || "[]"
        );

        donations.push(donation);

        localStorage.setItem(
            "foodDonations",
            JSON.stringify(donations)
        );

        alert("Food donation submitted successfully!");

        this.reset();

        window.location.href = "available.html";
    });
}
