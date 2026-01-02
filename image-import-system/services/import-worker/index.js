const { Worker } = require("bullmq");
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { Pool } = require("pg");

const pool = new Pool({ connectionString: process.env.DB_URL });

const s3 = new S3Client({
  endpoint: process.env.S3_ENDPOINT,
  region: "us-east-1",
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY,
    secretAccessKey: process.env.S3_SECRET_KEY,
  },
  forcePathStyle: true,
});

new Worker("image-import", async job => {
  const { file } = job.data;

  const upload = new PutObjectCommand({
    Bucket: "images",
    Key: file.name,
    Body: Buffer.from("dummy"),
    ContentType: file.mimeType,
  });

  await s3.send(upload);

  await pool.query(
    `INSERT INTO images 
     (name, google_drive_id, size, mime_type, storage_path, source)
     VALUES ($1,$2,$3,$4,$5,'google-drive')`,
    [file.name, file.id, file.size, file.mimeType, file.name]
  );
});
