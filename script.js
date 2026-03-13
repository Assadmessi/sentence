const originalInput = document.getElementById("originalInput");
const findInput = document.getElementById("findInput");
const replaceInput = document.getElementById("replaceInput");
const repeatInput = document.getElementById("repeatInput");
const repeatCount = document.getElementById("repeatCount");
const runBtn = document.getElementById("runBtn");
const clearBtn = document.getElementById("clearBtn");
const output = document.getElementById("output");

function printLine(text) {
  const line = document.createElement("div");
  line.className = "line";
  line.textContent = text;
  output.appendChild(line);
}

function clearOutput() {
  output.innerHTML = "";
}

function runApp() {
  clearOutput();

  const originalString = originalInput.value;
  const wordToFind = findInput.value;
  const wordToReplace = replaceInput.value;
  const wordToRepeat = repeatInput.value;
  const count = Number(repeatCount.value);

  printLine("Original string:");
  printLine(originalString);
  printLine("");

  if (wordToFind) {
    const replacedString = originalString.replace(wordToFind, wordToReplace);
    printLine("After using replace():");
    printLine(replacedString);
    printLine("");

    const replacedAllString = originalString.replaceAll(wordToFind, wordToReplace);
    printLine("After using replaceAll():");
    printLine(replacedAllString);
    printLine("");
  } else {
    printLine("Please enter a word to find for replace() and replaceAll().");
    printLine("");
  }

  if (wordToRepeat && count > 0) {
    const repeatedWord = (`${wordToRepeat} `).repeat(count).trimEnd();
    const newSentence = `I ${repeatedWord} learning.`;

    printLine("After using repeat():");
    printLine(repeatedWord);
    printLine("");

    printLine("New sentence with repeated word:");
    printLine(newSentence);
  } else {
    printLine("Please enter a valid word and repeat count.");
  }
}

runBtn.addEventListener("click", runApp);
clearBtn.addEventListener("click", clearOutput);

