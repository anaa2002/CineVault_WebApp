import mongoose from "mongoose";

const myListItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "A list item must belong to a user."],
    },

    tmdbId: {
      type: Number,
      required: [true, "A movie must have a TMDB id."],
    },

    mediaType: {
      type: String,
      enum: ["movie", "tv"],
      default: "movie",
    },

    title: {
      type: String,
      required: [true, "A saved item must have a title."],
    },

    posterPath: String,
    backdropPath: String,
    overview: String,
    releaseDate: String,
    voteAverage: Number,
  },
  { timestamps: true },
);

myListItemSchema.index({ user: 1, tmdbId: 1, mediaType: 1 }, { unique: true });

export default mongoose.model("MyListItem", myListItemSchema);
