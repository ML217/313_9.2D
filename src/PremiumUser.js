const admin = require('firebase-admin');
const serviceAccount = require('./devdeakin-app-78956-firebase-adminsdk-fbsvc-afc7241ab6.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
  // List of premium user UIDs
const premiumUserUIDs = [
  'HhGjG09AROPByFna6RjgsQ7uBld2', 
  //'7Vy2iPKq3jfMtOAecgg47PyQMH23'
];

// Set custom claim for each user
premiumUserUIDs.forEach(uid => {
  admin.auth().setCustomUserClaims(uid, { premium: true })
    .then(() => {
      console.log(` ${uid} marked as premium`);
    })
    .catch(err => {
      console.error(`Error setting custom claim for user ${uid}:`, err);
    });
});