const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", function() {
        cards.forEach(c => c.classList.remove("selected"));
        this.classList.add("selected");
    });
});

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", function(e) {
        e.stopPropagation();
        alert("Success!");
    });
});