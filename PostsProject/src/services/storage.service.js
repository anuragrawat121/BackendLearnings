const ImageKit = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

const uploadImage = async (buffer) => {
  const response = await client.files.upload({
    file: buffer.toString("base64"),
    fileName: "image.jpg",
  });
  return response;
};

module.exports = { uploadImage };
