import * as ftp from 'basic-ftp';
import 'dotenv/config';

async function deploy() {
  const client = new ftp.Client();
  client.ftp.verbose = true;

  try {
    await client.access({
      host: process.env.FTP_SERVER,
      user: process.env.FTP_USERNAME,
      password: process.env.FTP_PASSWORD,
      secure: true,
      secureOptions: { rejectUnauthorized: false }
    });

    console.log('Connesso ad Aruba. Caricamento dist/ in corso...');
    await client.ensureDir(process.env.FTP_SERVER_DIR || '/');
    await client.uploadFromDir('./dist');
    console.log('Deploy completato con successo!');
  } catch (err) {
    console.error('Errore durante il deploy:', err);
    process.exit(1);
  } finally {
    client.close();
  }
}

deploy();