import mongoose from 'mongoose'

const userSchema = new  mongoose.Schema(
  {
    username:{
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email:{
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password:{
      type: String,
      required: true,
      min: [6,"atLeast 6 entries required"]
    }
  },{timestamps: true})

export const user = mongoose.model('user', userSchema)  