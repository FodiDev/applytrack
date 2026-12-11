import mongoose from 'mongoose';
import 'dotenv/config';

import User from '../models/User.js';
import Application from '../models/Application.js';
import Interview from '../models/Interview.js';

const testModels = async () => {
  try {
    console.log('\n--- ApplyTrack Model Integration Test ---');

    // Check model registration
    console.log('User model:', User.modelName);
    console.log('Application model:', Application.modelName);
    console.log('Interview model:', Interview.modelName);

    // Check schema fields
    console.log('\nUser fields:', Object.keys(User.schema.paths));
    console.log('\nApplication fields:', Object.keys(Application.schema.paths));
    console.log('\nInterview fields:', Object.keys(Interview.schema.paths));

    // Check references
    console.log(
      '\nApplication user reference:',
      Application.schema.path('user').options.ref,
    );

    console.log(
      '\nInterview user reference:',
      Interview.schema.path('user').options.ref,
    );

    console.log(
      '\nInterview application reference:',
      Interview.schema.path('application').options.ref,
    );

    console.log('\nAll models loaded successfully!');
  } catch (error) {
    console.error('Model test failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
};

testModels();
