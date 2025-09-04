function detectFakeProfile(profile) {
  let score = 0;

  // Rule 1: Very short or weird username
  if (profile.username.length < 5 || /[0-9]{4,}/.test(profile.username)) {
    score += 20;
  }

  // Rule 2: No profile picture
  if (!profile.hasPic) {
    score += 30;
  }

  // Rule 3: Very few friends/followers
  if (profile.friends < 20) {
    score += 20;
  }

  // Rule 4: Very new account
  if (profile.accountAge < 30) {
    score += 20;
  }

  // Rule 5: Spammy bio
  if (/http|www|free|offer/i.test(profile.bio)) {
    score += 30;
  }

  return score >= 50 ? 
    {status: "Fake/Suspicious", score: score} : 
    {status: "Genuine", score: score};
}

// Example usage:
let profile1 = {
  username: "john1234",
  hasPic: false,
  friends: 5,
  accountAge: 10, // in days
  bio: "Click here for free offers: www.fake.com"
};

let profile2 = {
  username: "samantha_rose",
  hasPic: true,
  friends: 120,
  accountAge: 365,
  bio: "Nature lover 🌿 | Traveller | Foodie"
};

console.log(detectFakeProfile(profile1)); // Suspicious
console.log(detectFakeProfile(profile2)); // Genuine<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fake Profile Detection</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h2>Fake Profile Detection</h2>
    <label>Followers Count:</label>
    <input type="number" id="followers" placeholder="Enter followers">

    <label>Following Count:</label>
    <input type="number" id="following" placeholder="Enter following">

    <label>Total Posts:</label>
    <input type="number" id="posts" placeholder="Enter posts">

    <label>Account Age (days):</label>
    <input type="number" id="age" placeholder="Enter account age">

    <button onclick="checkProfile()">Check Profile</button>
<li>
    <a herf=" ">About me</a>
     <P>Hello!Im Dharani E currently pursuing B.sc.Information technology passoniate in fundamentalof web developer who loves coding and creating a user friendly websites.I also enjoy music in my free time.</p>
     <li>
     <a herf=" ">Contact me</a>
     <p>your name:
     <p>24bsit212dharanie@skacas.ac.in</p>

    <div id="result" class="result"></div>
  </div>

  <script src="script.js"></script>
</body>
</html>