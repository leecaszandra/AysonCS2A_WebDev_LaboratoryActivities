// get all inputs and button
const button = document.querySelector(".submitbutton");
const inputs = document.querySelectorAll(".inputbox");

button.addEventListener("click", function () {
    // get values
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const phone = inputs[2].value.trim();
    const date = inputs[3].value;
    const persons = inputs[4].value;
    const notes = inputs[5].value.trim();
    const entry = inputs[6].value.trim();

    // simple validation
    if (name === "" || email === "" || phone === "" || date === "" || persons === "") {
        alert("Please fill out all required fields!");
        return;
    }

    // success message
    alert(
        "Reservation Submitted!\n\n" +
        "Name: " + name +
        "\nEmail: " + email +
        "\nPhone: " + phone +
        "\nDate: " + date +
        "\nPersons: " + persons +
        "\nNotes: " + notes +
        "\nEntry: " + entry
    );
});
