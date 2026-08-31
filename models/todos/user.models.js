import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowecase: true,
    },
    email:{
      type: String,
      required: true,
      unique: true,
      lowecase: true,
    },
    password: {
      type: String,
      required: true,
      unique: true,
      min: [6,"atleast 6 entries"]
    },
  },
  { timestamps: true }
);

export const user = mongoose.model('user', userSchema)
