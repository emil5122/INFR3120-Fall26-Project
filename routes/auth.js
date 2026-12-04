const express = require ('express');
const router = express.Router();
const mongoose = require('mongoose')
const user = require('../models/user'); // Schema for users.
const bcrypt = require('bcrypt'); // allows for secure hashing of passwords.
const groceryList = require('../models/groceryList');
const saltRounds = 5 // Determines salt rounds used for bcrypt.

// If the user isn't logged in, send them to the login page
function requireLogin(req, res, next) {
    if (!req.session.userID) return res.status(401).json('Login before performing this action.')
    next()
}

// GET Routes (Returns pages) -: NO LONGER RELEVANT WITH ANGULAR FRONTEND.
/*
// Returns the login page.
router.get('/login', (req, res) => {
    res.render('login', { error: 'none' });
});

//Showsmthe registration page
router.get('/register', (req, res) => {
    res.render('register', { error: 'none' });
});

//Showsmthe registration page
router.get('/account', (req, res) => {
    res.render('account', { error: 'none' });
});

//Showsmthe registration page
router.get('/accountmanagement', (req, res) => {
    res.render('accountManagement', { passResetError: 'none', deletionError: 'none' });
});

*/ 
// POST Routes/API

// Used to create a new user, user must send desired username + password, then check db if username is taken.
router.post('/auth/register/newUser', async (req, res) => {
    try{
        let {UserUsername, UserPassword} = req.body // Gets the username and password from req.body which have been sent over by the form.
        let search = await user.findOne({username: UserUsername}) // Checks to see if the database already contains someone with the same username.
        console.log(search) 
        if(!search){ // If we didnt find one then we know the database does not contain someone with the same user.
            // Calculate hash for password + salt
            let hash = await bcrypt.hash(UserPassword, saltRounds)
            let newUser = new user({ // Creates a new user from schema, pulling the username and bcrypt hash from the bcrypt function.
                username: UserUsername,
                passwordHash: hash, // Storing hash because storing plaintext passwords is bad practice.
                // groceryLists: [] // Not used, replaced with different system.
            })
            await newUser.save().then( // Debug information after it saves, also lets user know its been created.
                console.log(newUser),
                res.status(200).json("Created, you may log in.")
            )
        }else{
            res.status(400).json("Username already chosen.")
            return // return just incase res.render doesnt work. (probably redudant)
        }
    }catch(err){
        console.log(err)
        res.status(500).json("An unknown error has occured.")
    }
});

// Used to delete a user, user must send username + password along with this request.
router.post('/auth/register/deleteUser', requireLogin, async (req, res) => {
    try{
        let {UserUsername, UserPassword} = req.body // Gets the username and password from req.body which have been sent over by the form.
            console.log(UserUsername, UserPassword)

            let search = await user.findOne({username: UserUsername}) // search to see if the user actually exists.
            if(!search){
                console.log('not found.') // we werent able to find the user.
                // Wrong password or username. Do not proceed.
                res.status(401).json("Incorrect username or password.")
            }else{
                console.log('found') // we found an entry in the database with the username, we will now compare passwords.
                // verify 
                let bcryptResult = await bcrypt.compare(UserPassword, search.passwordHash) // Bcrypt verifies the password provided againts what is in the database.
                if (bcryptResult == true){ // True means they match, we can delete their account now.

                    let ID = search._id // gets the id from the file so we can purge entries in grocerylists.
                    await search.deleteOne() // removes the user account + password from the database.
                    await groceryList.deleteMany({owner:ID}) // purges all lists associated with the user.

                   res.status(200).json("Account Deleted")
                }else{ //  Bcrypt returned false, they do not match. The user may not delete the account.
                    // Wrong password or username. Do not proceed.
                     res.status(401).json("Incorrect username or password.")
                }
            }
    }catch(err){
        console.error(err)
          res.status(500).json("An unknown error has occured.")
    }
});

// Used to update a user password, user must send username + password along with this request.
router.post('/auth/register/updateUser', requireLogin, async (req, res) => {
    try{

        let {UserUsername, UserPassword, NewUserPassword} = req.body // Gets the username and password and new password from req.body which have been sent over by the form.
        console.log(UserUsername, UserPassword, NewUserPassword)

        let search = await user.findOne({username: UserUsername}) // search to see if the user actually exists.
        if(!search){
            console.log('not found.') // we werent able to find the user.
            // Wrong password or username. Do not proceed.
            res.status(401).json("Incorrect username or password.")
        }else{
            console.log('found') // we found an entry in the database with the username, we will now compare passwords.
            // verify 
            let bcryptResult = await bcrypt.compare(UserPassword, search.passwordHash) // Bcrypt verifies the password provided againts what is in the database.
            if (bcryptResult == true){ // True means they match, we can change their password now.
                let hash = await bcrypt.hash(NewUserPassword, saltRounds) // hashes new password before inserting.
                search.passwordHash = hash 
                await search.save() // saves the document after altering the hash.
               res.status(200).json("Password changed.")
            }else{ //  Bcrypt returned false, they do not match. The user may not log in.
                // Wrong password or username. Do not proceed.
                res.status(401).json("Incorrect username or password.")
            }
        }
    }catch(err){
        console.error(err)
          res.status(500).json("An unknown error has occured.")
    }
});


router.post('/auth/logout', requireLogin, async (req,res) =>{
    try{
        req.session.destroy() // deletes session.
        console.log(`Destroyed session ${req.session}`)
        res.status(200).json("Logged out.")
    }catch(err){
        print(err)
        res.status(500).json("An unknown error has occured.")
    }
})

// Handles logging in functionality, user sends username + password, check db after hashing.
router.post('/auth/login', async (req, res) => {
    try{
        let {UserUsername, UserPassword} = req.body // Gets the username and password from req.body which have been sent over by the form.
        console.log(UserUsername, UserPassword)

        let search = await user.findOne({username: UserUsername}) // search to see if the user actually exists.
        if(!search){
            console.log('not found.') // we werent able to find the user.
            // Wrong password or username. Do not proceed.
             res.status(401).json("Incorrect username or password.")
        }else{
            console.log('found') // we found an entry in the database with the username, we will now compare passwords.
            // verify 
            let bcryptResult = await bcrypt.compare(UserPassword, search.passwordHash) // Bcrypt verifies the password provided againts what is in the database.
            if (bcryptResult == true){ // True means they match.
            req.session.userID = search._id // sets session userID to mongodb file.
            req.session.save(() =>{
                    res.status(200).json("Logged in.")
            })
        
            console.log(req.session.userID)
            }else{ //  Bcrypt returned false, they do not match. The user may not log in.
                // Wrong password or username. Do not proceed.
                 res.status(401).json("Incorrect username or password.")
            }
        }
    }catch(err){
        console.error(err)
        res.status(500).json("An unknown error has occured.")

    }

});

module.exports = router;