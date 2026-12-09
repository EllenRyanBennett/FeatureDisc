let comments = JSON.parse(localStorage.getItem("featureDiscComments")) || [];

function displayComments() {
    let template = Handlebars.compile(document.getElementById("comments-template").innerHTML);
    let thecontent = template(comments);
    document.getElementById("commentList").innerHTML = thecontent;
}

let showTimer;
let hideTimer;

function addComment(event) {
    event.preventDefault();
    const name = document.getElementById("commentName").value.trim();
    const comment = document.getElementById("commentText").value.trim();
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    if (name !== "" && comment !== "") {
        comments.unshift({"name": name, "comment": comment});
        localStorage.setItem("featureDiscComments", JSON.stringify(comments));
        document.getElementById("commentForm").reset();
        displayComments();
        document.getElementById("characterCount").textContent = "0 characters";
        const message = document.getElementById("commentMessage");
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
        message.textContent = "";
        showTimer = setTimeout(function() {
            message.textContent = "Thanks for your comment!";
            message.scrollIntoView({block: "nearest"});
            hideTimer = setTimeout(function() {
                message.textContent = "";
            }, 5000);
        }, 1000);
    } else {
        document.getElementById("commentMessage").textContent = "Please enter your name and comment.";
    }
}

document.getElementById("commentForm").addEventListener("submit", addComment);
displayComments();

document.getElementById("commentText").addEventListener("input", function() {
    document.getElementById("characterCount").textContent = this.value.length + " characters";
});
