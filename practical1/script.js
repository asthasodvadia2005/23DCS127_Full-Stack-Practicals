// Initial vote counts
const votes = {
    "JavaScript": 0,
    "Python": 0,
    "Java": 0,
    "C++": 0
  };
  
  // Handle vote button click
  function vote(language) {
    votes[language]++;
    updateVotes();
  }
  
  // Update UI with latest vote counts
  function updateVotes() {
    for (let lang in votes) {
      document.getElementById(lang).textContent = votes[lang];
    }
  }
  
  // Simulate real-time voting from other users
  setInterval(() => {
    const languages = Object.keys(votes);
    const randomLang = languages[Math.floor(Math.random() * languages.length)];
    votes[randomLang]++;
    updateVotes();
  }, 2000); // Every 2 seconds
  