import * as ftp from 'basic-ftp';
import 'dotenv/config';

async function deploy() {
  const client = new ftp.Client();
  client.ftp.verbose = true;

  try {
    await client.access({
      host: process.env.ftp.conformagroup.it,
      user: process.env.4062365@aruba.it,
      password: process.env.Welaten101@@,
      secure: true, // FTPS esplicito per Aruba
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