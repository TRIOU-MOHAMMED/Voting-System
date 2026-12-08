const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/user.model");

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:5000/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;
        const googleId = profile.id;
        const username = profile.displayName;
        let user = await User.findByGoogleId(googleId);

        if (user) {
          return done(null, user);
        }
        user = await User.findByEmail(email);

        if (user) {
          await User.linkGoogleAccount(user.id, googleId);
          user.google_id = googleId;
          return done(null, user);
        }
        const result = await User.createWithGoogle(username, email, googleId);
        user = await User.findById(result.insertId);

        done(null, user);
      } catch (error) {
        console.error("Google OAuth Error:", error);
        done(error, null);
      }
    }
  )
);

module.exports = passport;
