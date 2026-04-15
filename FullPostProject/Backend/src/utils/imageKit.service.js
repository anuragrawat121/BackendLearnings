import ImageKit from "@imagekit/nodejs";
import fs from "fs";

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

const uploadFile = async (localFilePath, fileName) => {
  try {
    if (!localFilePath) return null;

    // Read the file from the local path
    const fileBuffer = fs.readFileSync(localFilePath);

    const response = await client.files.upload({
      file: fileBuffer.toString("base64"),
      fileName: fileName,
    });

    // Clean up the local file after upload
    fs.unlinkSync(localFilePath);

    return response;
  } catch (error) {
    // Clean up the local file even if upload fails
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }
    console.error("ImageKit Upload Error: ", error);
    return null;
  }
};
export { uploadFile };
