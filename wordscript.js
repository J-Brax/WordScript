//p1-js-console-app.js - WORDLE JS CLI Ver.

const readline = require('node:readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

class WordleGame {
  constructor(appName) {
    this.appName = appName;
    this.wordList = ['APPLE'];
    this.wordList.sort();
    this.maxAttempts = 6;
    this.currentWord = '';
    this.attempts = [];
    this.gameStats = {
      played: 0,
      won: 0,
      lost: 0,
    };
  }

  mainPage() {
    const page = `
        ${this.appName}
        Get 6 chances to guess a 5-letter word.

        Created by: Brax

        [1]-New Game     [2]-How to Play     [3]-Statistics
        [4]-Manage Words     [5]-Exit
    `;

    console.log(page);

    rl.question('Choose action: ', (answer) => {
      switch (answer) {
        case '1':
          console.clear();
          this.startNewGame();
          break;

        case '2':
          console.clear();
          this.howToPlayPage();
          break;

        case '3':
          console.clear();
          this.statisticsPage();
          break;

        case '4':
          console.clear();
          this.manageWordsPage();
          break;

        case '5':
          console.log('Thank you for playing Wordle!');
          rl.close();
          break;

        default:
          console.clear();
          console.log('\x1b[41m\x1b[30mInvalid Option. Please choose 1-5.\x1b[0m');
          this.mainPage();
      }
    });
  }

  howToPlayPage() {
    const page = `
        ${this.appName}
             ░█░█░█▀█░█░█░░░▀█▀░█▀█░░░█▀█░█░░░█▀█░█░█
             ░█▀█░█░█░█▄█░░░░█░░█░█░░░█▀▀░█░░░█▀█░░█░
             ░▀░▀░▀▀▀░▀░▀░░░░▀░░▀▀▀░░░▀░░░▀▀▀░▀░▀░░▀░

        Guess the WORDLE in 6 tries.

        - Each guess must be a valid 5-letter word
        - After each guess, the color shows how close you are:

        Color Guide:
        \x1b[42m  GREEN  \x1b[0m  - Letter is correct and in the right position
        \x1b[43m  YELLOW \x1b[0m - Letter is in the word but wrong position
        \x1b[100m  GRAY   \x1b[0m - Letter is not in the word

        Example:
        If the word is APPLE and you guess ALARM:
        \x1b[42m A \x1b[0m - \x1b[42m GREEN \x1b[0m  (correct position)
        \x1b[43m L \x1b[0m - \x1b[43m YELLOW \x1b[0m (in word, wrong position)
        \x1b[100m A \x1b[0m - \x1b[100m GRAY \x1b[0m   (already used, wrong position)
        \x1b[100m R \x1b[0m - \x1b[100m GRAY \x1b[0m   (not in word)
        \x1b[100m M \x1b[0m - \x1b[100m GRAY \x1b[0m   (not in word)

        [1]-Back to Main Page
    `;

    console.log(page);

    rl.question('Choose action: ', (answer) => {
      switch (answer) {
        case '1':
          console.clear();
          this.mainPage();
          break;

        default:
          console.clear();
          console.log('\x1b[41m\x1b[30mInvalid Option\x1b[0m');
          this.howToPlayPage();
      }
    });
  }

  statisticsPage() {
    const page = `
        ${this.appName}
                      ░█▀▀░▀█▀░█▀█░▀█▀░█▀▀
                      ░▀▀█░░█░░█▀█░░█░░▀▀█
                      ░▀▀▀░░▀░░▀░▀░░▀░░▀▀▀
    `;

    console.log(page);
    console.log('Games Played:', this.gameStats.played);
    console.log('Games Won:', this.gameStats.won);
    console.log('Games Lost:', this.gameStats.lost);
    
    if (this.gameStats.played > 0) {
      const winRate = ((this.gameStats.won / this.gameStats.played) * 100).toFixed(1);
      console.log('Win Rate:', winRate + '%');
    }

    console.log('\n[1]-Back to Main Page');

    rl.question('Choose action: ', (answer) => {
      switch (answer) {
        case '1':
          console.clear();
          this.mainPage();
          break;

        default:
          console.clear();
          console.log('\x1b[41m\x1b[30mInvalid Option\x1b[0m');
          this.statisticsPage();
      }
    });
  }

  manageWordsPage() {
    const page = `
        ${this.appName}
          ░█▄█░█▀█░█▀█░█▀█░█▀▀░█▀▀░░░█░█░█▀█░█▀▄░█▀▄░█▀▀
          ░█░█░█▀█░█░█░█▀█░█░█░█▀▀░░░█▄█░█░█░█▀▄░█░█░▀▀█
          ░▀░▀░▀░▀░▀░▀░▀░▀░▀▀▀░▀▀▀░░░▀░▀░▀▀▀░▀░▀░▀▀░░▀▀▀

        [1]-Add Word     [2]-Remove Word     [3]-View Words     [4]-Back to Main Page
    `;

    console.log(page);

    rl.question('Choose action: ', (answer) => {
      switch (answer) {
        case '1':
          console.clear();
          this.addWord();
          break;

        case '2':
          console.clear();
          this.removeWord();
          break;

        case '3':
          console.clear();
          this.viewWordsList();
          break;

        case '4':
          console.clear();
          this.mainPage();
          break;

        default:
          console.clear();
          console.log('\x1b[41m\x1b[30mInvalid Option. Please choose 1-4.\x1b[0m');
          this.manageWordsPage();
      }
    });
  }

  addWord() {
    console.log(`
        ${this.appName}
        Add a new 5-letter word to the word list
    `);

    rl.question('Enter a 5-letter word (or type "back" to return): ', (word) => {
      const upperWord = word.toUpperCase().trim();

      if (upperWord === 'BACK') {
        console.clear();
        this.manageWordsPage();
        return;
      }

      if (upperWord.length !== 5) {
        console.clear();
        console.log('\x1b[41m\x1b[30mInvalid input! Word must be exactly 5 letters.\x1b[0m');
        this.addWord();
        return;
      }

      if (!/^[A-Z]+$/.test(upperWord)) {
        console.clear();
        console.log('\x1b[41m\x1b[30mInvalid input! Please use only letters (A-Z).\x1b[0m');
        this.addWord();
        return;
      }

      if (this.wordList.includes(upperWord)) {
        console.clear();
        console.log('\x1b[43m\x1b[30mWord already exists in the word list!\x1b[0m');
        this.addWord();
        return;
      }

      this.wordList.push(upperWord);
      this.wordList.sort();
      console.clear();
      console.log(`\x1b[42m\x1b[30mWord "${upperWord}" added successfully!\x1b[0m`);
      this.manageWordsPage();
    });
  }

  removeWord() {
    console.log(`
        ${this.appName}
        Remove a word from the word list
    `);

    if (this.wordList.length === 0) {
      console.log('\x1b[43m\x1b[30mNo words in the list to remove!\x1b[0m\n');
      console.log('[1]-Back to Manage Words');
      rl.question('Choose action: ', (answer) => {
        console.clear();
        this.manageWordsPage();
      });
      return;
    }

    console.log('\nCurrent words:');
    this.wordList.forEach((word, index) => {
      console.log(`${index + 1}. ${word}`);
    });

    rl.question('\nEnter the word to remove (or type "back" to return): ', (word) => {
      const upperWord = word.toUpperCase().trim();

      if (upperWord === 'BACK') {
        console.clear();
        this.manageWordsPage();
        return;
      }

      const wordIndex = this.wordList.indexOf(upperWord);

      if (wordIndex === -1) {
        console.clear();
        console.log('\x1b[41m\x1b[30mWord not found in the word list!\x1b[0m');
        this.removeWord();
        return;
      }

      this.wordList.splice(wordIndex, 1);
      console.clear();
      console.log(`\x1b[42m\x1b[30mWord "${upperWord}" removed successfully!\x1b[0m`);
      this.manageWordsPage();
    });
  }

  viewWordsList() {
    console.log(`
        ${this.appName}
        Current Word List
    `);

    if (this.wordList.length === 0) {
      console.log('\x1b[43m\x1b[30mNo words in the list!\x1b[0m\n');
    } else {
      console.log(`\nTotal words: ${this.wordList.length}\n`);
      this.wordList.forEach((word, index) => {
        console.log(`${index + 1}. ${word}`);
      });
      console.log('');
    }

    console.log('[1]-Back to Manage Words');

    rl.question('Choose action: ', (answer) => {
      switch (answer) {
        case '1':
          console.clear();
          this.manageWordsPage();
          break;

        default:
          console.clear();
          console.log('\x1b[41m\x1b[30mInvalid Option\x1b[0m');
          this.viewWordsList();
      }
    });
  }

  startNewGame() {
    if (this.wordList.length === 0) {
      console.log('\x1b[41m\x1b[30mCannot start game! No words in the word list.\x1b[0m');
      console.log('\x1b[43m\x1b[30mPlease add words first using the Manage Words option.\x1b[0m\n');
      console.log('[1]-Back to Main Page');
      rl.question('Choose action: ', (answer) => {
        console.clear();
        this.mainPage();
      });
      return;
    }
    this.currentWord = this.wordList[Math.floor(Math.random() * this.wordList.length)];
    this.attempts = [];
    this.gamePage();
  }

  gamePage() {
    const page = `
        ${this.appName}
        Get 6 chances to guess a 5-letter word

        Attempts: ${this.attempts.length}/${this.maxAttempts}
    `;

    console.log(page);

    // display previous attempts
    this.displayAttempts();

    if (this.attempts.length >= this.maxAttempts) {
      console.log(`\n\x1b[41m\x1b[30mGame Over! The word was:\x1b[0m\x1b[42m${this.currentWord}\x1b[0m`);
      this.gameStats.played++;
      this.gameStats.lost++;
      console.log('\n[1]-Back to Main Page');

      rl.question('Choose action: ', (answer) => {
        console.clear();
        this.mainPage();
      });
      return;
    }

    rl.question('\nEnter your 5-letter guess (or type "quit" to exit): ', (guess) => {
      const upperGuess = guess.toUpperCase().trim();

      if (upperGuess === 'QUIT') {
        console.clear();
        this.mainPage();
        return;
      }

      if (upperGuess.length !== 5) {
        console.clear();
        console.log('\x1b[41m\x1b[30mInvalid input! Your guess must be exactly 5 letters.\x1b[0m');
        this.gamePage();
        return;
      }

      if (!/^[A-Z]+$/.test(upperGuess)) {
        console.clear();
        console.log('\x1b[41m\x1b[30mInvalid input! Please use only letters (A-Z).\x1b[0m');
        this.gamePage();
        return;
      }

      this.attempts.push(upperGuess);

      if (upperGuess === this.currentWord) {
        console.clear();
        const page = `
        ${this.appName}
        Get 6 chances to guess a 5-letter word

        Attempts: ${this.attempts.length}/${this.maxAttempts}
    `;
        console.log(page);
        this.displayAttempts();
        console.log('\n\x1b[42mCongratulations! You guessed the word!\x1b[0m');
        this.gameStats.played++;
        this.gameStats.won++;
        console.log('\n[1]-Back to Main Page');

        rl.question('Choose action: ', (answer) => {
          console.clear();
          this.mainPage();
        });
      } else {
        console.clear();
        this.gamePage();
      }
    });
  }

  displayAttempts() {
    if (this.attempts.length === 0) {
      console.log('\nNo attempts yet. Start guessing!\n');
      return;
    }

    console.log('\nYour guesses:\n');

    this.attempts.forEach((attempt, index) => {
      const result = this.checkGuess(attempt);
      let display = '';

      for (let i = 0; i < attempt.length; i++) {
        const letter = attempt[i];
        const status = result[i];

        if (status === 'correct') {
          display += `\x1b[42m\x1b[30m ${letter} \x1b[0m `;
        } else if (status === 'present') {
          display += `\x1b[43m\x1b[30m ${letter} \x1b[0m `;
        } else {
          display += `\x1b[100m\x1b[30m ${letter} \x1b[0m `;
        }
      }

      console.log(`${index + 1}. ${display}`);
    });

    console.log('');
  }

  checkGuess(guess) {
    const result = [];
    const wordArray = this.currentWord.split('');
    const guessArray = guess.split('');
    const letterCount = {};

    // count letters in target word
    for (let letter of wordArray) {
      letterCount[letter] = (letterCount[letter] || 0) + 1;
    }

    // first pass: mark correct positions
    for (let i = 0; i < guessArray.length; i++) {
      if (guessArray[i] === wordArray[i]) {
        result[i] = 'correct';
        letterCount[guessArray[i]]--;
      } else {
        result[i] = 'unknown';
      }
    }

    // second pass: mark present letters
    for (let i = 0; i < guessArray.length; i++) {
      if (result[i] === 'unknown') {
        if (letterCount[guessArray[i]] > 0) {
          result[i] = 'present';
          letterCount[guessArray[i]]--;
        } else {
          result[i] = 'absent';
        }
      }
    }

    return result;
  }

  run() {
    console.clear();
    this.mainPage();
  }
}

const wordleApp = new WordleGame(`
        ██╗    ██╗ ██████╗ ██████╗ ██████╗          
        ██║    ██║██╔═══██╗██╔══██╗██╔══██╗         
        ██║ █╗ ██║██║   ██║██████╔╝██║  ██║         
        ██║███╗██║██║   ██║██╔══██╗██║  ██║         
        ╚███╔███╔╝╚██████╔╝██║  ██║██████╔╝         
        ╚══╝╚══╝  ╚═════╝ ╚═╝  ╚═╝╚═════╝                                                
        ███████╗ ██████╗██████╗ ██╗██████╗ ████████╗
        ██╔════╝██╔════╝██╔══██╗██║██╔══██╗╚══██╔══╝
        ███████╗██║     ██████╔╝██║██████╔╝   ██║   
        ╚════██║██║     ██╔══██╗██║██╔═══╝    ██║   
        ███████║╚██████╗██║  ██║██║██║        ██║   
        ╚══════╝ ╚═════╝╚═╝  ╚═╝╚═╝╚═╝        ╚═╝   
`);
wordleApp.run();
