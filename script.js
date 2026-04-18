const text = "Aku nggak jago ngomong...\n\nTapi aku selalu serius kalau soal kamu.\n\nKamu itu rumah yang nggak pernah aku punya.\n\nDan kalau aku boleh jujur...\n\nAku sayang kamu ❤️";

let i = 0;

function startExperience() {
    document.querySelector(".start-screen").style.display = "none";
    document.querySelector(".container").classList.remove("hidden");

    document.getElementById("music").play();

    typeWriter();
    createHearts();
}

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

function createHearts() {
    setInterval(() => {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }, 300);
}