const { google } = require("googleapis");

async function listImages(folderId) {
  const auth = new google.auth.GoogleAuth({
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });

  const drive = google.drive({ version: "v3", auth });

  const res = await drive.files.list({
    q: `'${folderId}' in parents`,
    fields: "files(id, name, size, mimeType)",
  });

  return res.data.files;
}

module.exports = { listImages };
