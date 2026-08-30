// 1. Select Output & Buttons
const passwordInput = document.getElementById('password');
const copyBtn = document.getElementById('copy-btn');
const generateBtn = document.getElementById('generate-btn');

// 2. Select Range Slider & Display Number
const lengthSlider = document.querySelector('input[type="range"]');
const lengthValue = document.getElementById('length-val');

// 3. Select Checkboxes
const uppercaseEl = document.getElementById('uppercase'); // or use querySelector based on your HTML
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');

const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numbersChars = "0123456789";
const symbolsChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";



// Sync slider value with length display text
lengthSlider.addEventListener('input', (e) => {
    lengthValue.textContent = e.target.value;
});

function generatePassword(){
    let allowedChars = "";
    let password = "";
    if(uppercaseEl.checked){
        allowedChars += uppercaseChars;
    };
     if(lowercaseEl.checked){
        allowedChars += lowercaseChars;
    };
 if(numbersEl.checked){
        allowedChars += numbersChars;
    };
 if(symbolsEl.checked){
        allowedChars += symbolsChars;
    };
    if(allowedChars === ""){
        alert("please select some option");
        return;
    }

    for(let i=0;i<lengthSlider.value;i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    passwordInput.value = password;
    console.log(password);

}

generateBtn.addEventListener('click', generatePassword);

// copyBtn.addEventListener('click', () => {
//     if( passwordInput.value == ""){
//         alert("nothing to copy");
//     }
//     navigator.clipboard.writeText(passwordInput.value).then(() => {
//         alert("copied");
//     }).catch(err => {
//             console.error("Failed to copy: ", err);
//         });
// })


copyBtn.addEventListener('click', () => {
    if (!passwordInput.value) {
        alert("Pehle password generate toh kar lo, bhai!");
        return;
    }

    navigator.clipboard.writeText(passwordInput.value)
        .then(() => {
            // 1. Icon samet poora HTML structure save kar lo
            const originalHTML = copyBtn.innerHTML;

            // 2. Temporarily "COPIED!" text set karo
            copyBtn.innerText = "COPIED!";

            // 3. 2 seconds baad wapas original HTML (Icon + structure) restore kar do
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
            }, 2000);
        })
        .catch(err => {
            console.error("Failed to copy: ", err);
        });
});