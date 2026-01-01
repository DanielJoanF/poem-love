const message = `\n Aku tidak pernah menyesal menjatuhkan hati ku sejatuh jatuhnya pada mu. 
Aku tidak pernah menyesal meletakan perasaan hebat ini untukmu. 
Biarlah seisi dunia tidak memberi ruang untuk kita, aku tetap mencintaimu.
\n Sejak mengenalmu, dunia terasa lebih berwarna. 
Kecantikanmu adalah lukisan nyata,
dan tuturmu adalah melodi terindah yang membuatku terpana.
\n - niel`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
