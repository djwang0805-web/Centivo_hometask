const express = require('express');
const router = express.Router();
const User = require('../models/user');
const mongoose = require('mongoose');

// MODE: GET
// API: /users/:id
// DESC: get user by id
router.get('/:id', (req, res) => {
  const id = req.params.id;
  if(!mongoose.Types.ObjectId.isValid(id)) {
     return res.status(400).json({
      msg: 'Invalid ObjectID'
    });
  }
  User.findById(id).then( user => {
    if (user) {
      if( user.age > 21){
        res.status(200).json(user);
      }
      else {
        res.status(400).json({msg: 'the age must be above 21'});
      }
    }
    else {
      res.status(404).json({msg: 'user not found'});
    }
  } )
  .catch(err => {
    res.status(500).json({
      msg: `an error occured: ${err.message}`
    })
  });
});


/*---------------------------------Plus-----------------------------------*/

// MODE: GET
// API: /users
// DESC: get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ msg: `An error occurred: ${err.message}` });
  }
});

// MODE: GET
// API: /users
// DESC: update
router.post('/', async (req, res) => {
  if (!req.body) return res.status(400).json({ msg: 'bad request' });
  try
  {
    const {name, email, age} = req.body;
    const user = new User({name, email, age});
    const existOne = await User.findOne({email});
    if( existOne ) {
      return res.status(400).json({msg: 'already exists'});
    }
    await user.save();
    res.status(201).json({msg: 'success'});
  }
  catch(err) {
    res.status(500).json({msg: `an error occured: ${err.message}`});
  }
  
})

// MODE: DELETE
// API: /users/:id
// DESC: delete a document by id
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  User.deleteOne({_id: id})
    .then( user => {
      res.status(200).json({msg: 'Deleted success', data: user});
    })
    .catch( err => {
      res.status(500).json({msg: `delete operation failed: ${err.message}`});
    })
})

// MODE: PUT
// API: /users/id
// DESC: update a document by id, req.body
router.put('/:id', async (req, res) => {
  const id = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ msg: 'Invalid ObjectID' });
  }

  try {
    const { name, email, age } = req.body;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.age = age || user.age;
    await user.save();

    res.json({ msg: 'User updated successfully', data: user });
  } catch (err) {
    res.status(400).json({ msg: `Update failed: ${err.message}` });
  }
});

module.exports = router;