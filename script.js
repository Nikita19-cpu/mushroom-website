function sendWhatsApp() {
    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let message = document.getElementById("message").value;

    let whatsappMessage =
        "Name: " + name +
        "%0AMobile: " + mobile +
        "%0AMessage: " + message;

    let phoneNumber = "919926829686"; // apna number yahan daalo

    let url = "https://wa.me/" + phoneNumber + "?text=" + whatsappMessage;
    window.open(url, "_blank");
}