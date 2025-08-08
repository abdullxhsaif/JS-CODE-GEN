document.getElementById("generateBtn").addEventListener("click", generateCode);

function generateCode() {
    const characters = `ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890`;
    let code = ``;
    const length = 8;

    for (let index = 0; index < length; index++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        code += characters[randomIndex];
    }
document.getElementById("code").innerText = "Your Code : " + code;
}

