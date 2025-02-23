/**
 * Base By Siputzx
 * Created On 22/2/2024
 * Contact Me on wa.me/6288292024190
 * Supported By Gpt Assistant 
 
 - Veemon Is Blue -
 
 • Base Remaked By ziyo
 • No Having Team For Ever
*/

console.clear()
require('../system/config')
const { default: makeWASocket, getAggregateVotesInPollMessage, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion, makeInMemoryStore, jidDecode, proto, getContentType, downloadContentFromMessage, fetchLatestWaWebVersion } = require("@adiwajshing/baileys");
const fs = require("fs");
const chalk = require("chalk")
const cfont = require('cfonts')
const pino = require("pino");
const lolcatjs = require('lolcatjs')
const path = require('path')
const NodeCache = require("node-cache");
const qrcode = require('qrcode-terminal');
const fetch = require("node-fetch")
const FileType = require('file-type')
const _ = require('lodash')
const { Boom } = require("@hapi/boom");
const PhoneNumber = require("awesome-phonenumber");
const readline = require("readline");
const { smsg, color, getBuffer } = require("../lib/myfunc.js")
const { imageToWebp, videoToWebp, writeExifImg, writeExifVid } = require('../lib/exif.js')
const { toAudio, toPTT, toVideo } = require('../lib/converter.js')
const process = require('process');
const moment = require("moment-timezone")
const os = require('os');
const speed = require('performance-now')
const checkDiskSpace = require('check-disk-space').default;
const yargs = require('yargs/yargs')
const store = makeInMemoryStore({ logger: pino().child({ level: "silent", stream: "store" }) });
global.opts = new Object(yargs(process.argv.slice(2)).exitProcess(false).parse())

const { bytesToSize, checkBandwidth, formatSize, jsonformat, nganuin, runtime, shorturl, formatp, getGroupAdmins } = require("../lib/myfunc");
const {
    formatDate,
    getTime,
    isUrl,
    await,
    sleep,
    clockString,
    msToDate,
    sort,
    toNumber,
    enumGetKey,
    fetchJson,
    json,
    delay,
    format,
    logic,
    generateProfilePicture,
    parseMention,
    getRandom,
    fetchBuffer,
    buffergif,
    totalcase
} = require('../system/myfunc')

const low = require('../lib/lowdb');
const { Low, JSONFile } = low;
const mongoDB = require('../lib/mongoDB');

const opts = yargs(process.argv.slice(2)).exitProcess(false).parse();
const dbPath = './database/src/database.json';


let aksesData = JSON.parse(fs.readFileSync('./database/src/joinrpgid/rpg/rpg.json'));
let idData = JSON.parse(fs.readFileSync('./database/user/inventory.json'));

function saveAksesData() {
  fs.writeFileSync('./database/src/joinrpgid/rpg/rpg.json', JSON.stringify(aksesData));
}

function saveIdData() {
  fs.writeFileSync('./database/user/inventory.json', JSON.stringify(idData));
}

aksesData = new Proxy(aksesData, {
  set(target, prop, value) {
    target[prop] = value;
    saveAksesData(); 
    return true;
  }
});

idData = new Proxy(idData, {
  set(target, prop, value) {
    target[prop] = value;
    saveIdData(); 
    return true;
  }
});

const addDbakses = (sender) => {
  aksesData.id = sender;
  aksesData.akses = 0;
  aksesData.error = 0;
};

const addakses = (amount) => {
  if (aksesData) {
    aksesData.akses += amount;
  }
};

const kurangakses = (amount) => {
  if (aksesData) {
    aksesData.akses -= amount;
  }
};

const getakses = () => {
  if (aksesData) {
    if (aksesData.akses === 3) {
      console.log('3 num');
    }
    return aksesData.akses;
  }
  return undefined;
};

const addDbid = (sender) => {
  idData.id = sender;
  idData.iducp = 0;
};

const addid = (amount) => {
  if (idData) {
    idData.iducp += amount;
  }
};

const kurangid = (amount) => {
  if (idData) {
    idData.iducp -= amount;
  }
};

const getid = () => {
  return idData ? idData.iducp : undefined;
};



let db;
if (urldb !== '') {
db = new mongoDB(urldb);
console.log("[Berhasil tersambung ke database MongoDB]");
} else {
db = new JSONFile(dbPath);
console.log(chalk.blue.bold("[Berhasil tersambung ke database Lokal]"));
}

global.db = new Low(db);
global.DATABASE = global.db;

global.loadDatabase = async function loadDatabase() {
if (global.db.READ) return new Promise((resolve) => setInterval(function () { (!global.db.READ ? (clearInterval(this), resolve(global.db.data == null ? global.loadDatabase() : global.db.data)) : null) }, 1 * 1000));
if (global.db.data !== null) return;
global.db.READ = true;
await global.db.read();
global.db.READ = false;

global.db.data = {
users: {},
chats: {},
game: {},
database: {},
settings: {},
setting: {},
others: {},
sticker: {},
...(global.db.data || {})
};

global.db.chain = _.chain(global.db.data);
};

global.loadDatabase();

process.on('uncaughtException', console.error);

if (global.db) setInterval(async () => {
    if (global.db.data) await global.db.write()
  }, 30 * 1000)



function createTmpFolder() {
const folderName = "tmp";
if (!fs.existsSync(folderName)) {
fs.mkdirSync(folderName);
console.log(chalk.blue.bold(`Folder '${folderName}' berhasil dibuat.`))
} else {
//console.log(chalk.blue(`Folder '${folderName}' sudah ada.`))
}
}
createTmpFolder();

const question = (text) => {
const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});
return new Promise((resolve) => {
rl.question(text, resolve)
})
};


const { version, isLatest } = fetchLatestBaileysVersion();
const msgRetryCounterCache = new NodeCache();
async function startBotz() {
function credsExist() {
    return fs.existsSync('./lib/session/creds.json');
}
let usePairingCode = false
if (!credsExist()) {
console.clear()
const optionauth = await question(chalk.blue.bold(`\n${chalk.blue.bold("「 Pilih Methode Koneksi 」")}\n\n1. Scan QR ${chalk.white.bold("[ Memerlukan Scan ]")}\n2. Pairing Code ${chalk.white.bold("[ Tanpa Scan ]")}\n${chalk.white.bold("•")} ──> `));
 usePairingCode = optionauth.trim() === '2';
}
const browserOption = usePairingCode ? ['Ubuntu', 'Chrome', '20.0.04'] : ['Veemon Md', 'Safari', '2.0.0'];
const { state, saveCreds } = await useMultiFileAuthState("./lib/session");
const ptz = makeWASocket({
    logger: pino({ level: "silent" }),
    printQRInTerminal: !usePairingCode,  
    auth: state,
    isLatest: true,
    msgRetryCounterCache,
    connectTimeoutMs: 60000,
    defaultQueryTimeoutMs: 0,
    keepAliveIntervalMs: 10000,
    emitOwnEvents: true,
    fireInitQueries: true,
    generateHighQualityLinkPreview: true,
    syncFullHistory: true,
    markOnlineOnConnect: true,
    browser: browserOption,
    getMessage: async (key) => {
        if (store) {
            const msg = await store.loadMessage(key.remoteJid, key.id);
            return msg.message;
        }
        return { conversation: "Vee.. Headshot !!" };
    },
});

if (!ptz.authState.creds.registered && usePairingCode) {
console.clear()
    console.log(chalk.blue.bold(`\n\n ‎ ‎  Veemon - Multi Device • Ziyo Official`));
    console.log(chalk.white(' ‎ ‎_____________________________________\n'));
    console.log(chalk.blue.bold("Masukkan Nomor Yang Aktif . . ."))
    const phoneNumber = await question("     ");
    const code = await ptz.requestPairingCode(phoneNumber.trim());
    console.log(chalk.blue.bold(`${chalk.white.bold("Pairing code :")} -[ ${chalk.white.bold(code)} ]-`));
}


async function getMessage(key){
if (store) {
const msg = await store.loadMessage(key.remoteJid, key.id)
return msg?.message
}
return {
conversation: "Vee!!! HEADSHOT!"
}
}

store.bind(ptz.ev);
ptz.ev.on('messages.update', async (chatUpdate) => {
try {
    for(const { key, update } of chatUpdate) {
     let forpollup = chatUpdate[0].update.pollUpdates
        if(forpollup) {
            // Payload key
            const pollCreation = await getMessage(key);
            
            // Jika itu dari bot Veemon            
            if(pollCreation && key.fromMe) {
                const pollUpdate = await getAggregateVotesInPollMessage({
                    message: pollCreation,
                    pollUpdates: forpollup,
                });
                var toCmd = pollUpdate.filter(v => v.voters.length !== 0)[0]?.name;
                if (toCmd == undefined) {
                    return
                } else {
                    var prefCmd = "." + toCmd;
                    await ptz.appenTextMessage(prefCmd, chatUpdate);
                    //auto delet poll update
                       ptz.sendMessage(key.remoteJid,
			    {
			        delete: {
			            remoteJid: key.remoteJid,
			            fromMe: true,
			            id: key.id,
			            participant: key.participant
			        }
			    })
			    
                }
            }
        }
    }
    } catch(e) {
    console.log(e)
    }
    })
    
ptz.ev.on("messages.upsert", async (chatUpdate) => {
 try {

  const mek = chatUpdate.messages[0]
if (!mek.message) return
mek.message = (Object.keys(mek.message)[0] === 'ephemeralMessage') ? mek.message.ephemeralMessage.message : mek.message
if (mek.key && mek.key.remoteJid === 'status@broadcast'){
 await ptz.readMessages([mek.key]) }
if (!ptz.public && !mek.key.fromMe && chatUpdate.type === 'notify') return
if (mek.key.id.startsWith('BAE5') && mek.key.id.length === 16) return
const m = smsg(ptz, mek, store)
require("../message")(ptz, m, chatUpdate, store)
 } catch (err) {
 console.log(err)
 }
});

ptz.ev.on('group-participants.update', async (anu) => {
if (global.welcome) {
const { welcome } = require ('../system/welcome.js')
let _welcome = JSON.parse(fs.readFileSync('./database/welcome.json'))
 let _left = JSON.parse(fs.readFileSync('./database/left.json'))         
const iswel = _welcome.includes(anu.id)
const isLeft = _left.includes(anu.id)
welcome(iswel, isLeft, ptz, anu)
}
})


// Setting
ptz.decodeJid = (jid) => {
if (!jid) return jid;
if (/:\d+@/gi.test(jid)) {
let decode = jidDecode(jid) || {};
return (decode.user && decode.server && decode.user + "@" + decode.server) || jid;
} else return jid;
};

ptz.ev.on("contacts.update", (update) => {
for (let contact of update) {
let id = ptz.decodeJid(contact.id);
if (store && store.contacts) store.contacts[id] = { id, name: contact.notify };
}
});

ptz.getName = (jid, withoutContact = false) => {
id = ptz.decodeJid(jid);
withoutContact = ptz.withoutContact || withoutContact;
let v;
if (id.endsWith("@g.us"))
return new Promise(async (resolve) => {
v = store.contacts[id] || {};
if (!(v.name || v.subject)) v = ptz.groupMetadata(id) || {};
resolve(v.name || v.subject || PhoneNumber("+" + id.replace("@s.whatsapp.net", "")).getNumber("international"));
});
else
v =
id === "0@s.whatsapp.net"
? {
id,
name: "WhatsApp",
}
: id === ptz.decodeJid(ptz.user.id)
? ptz.user
: store.contacts[id] || {};
return (withoutContact ? "" : v.name) || v.subject || v.verifiedName || PhoneNumber("+" + jid.replace("@s.whatsapp.net", "")).getNumber("international");
};

ptz.public = false

ptz.serializeM = (m) => smsg(ptz, m, store)

ptz.ev.on('connection.update', async (update) => {
const {
qr,
connection,
lastDisconnect
} = update
try{
if (qr && !usePairingCode) {
    console.log(chalk.blue.bold(`\n\n ‎ ‎  Veemon - Multi Device • Ziyo Official`));
    console.log(chalk.white(' ‎ ‎_____________________________________\n'));
    console.log(chalk.blue.bold("Silahkan Scan Qr Di Bawah . . ."))
    setTimeout(() => {
    qrcode.generate(qr, { small: true }); 
    }, 3100)
    }
if (connection === 'close') {
let reason = new Boom(lastDisconnect?.error)?.output.statusCode
if (reason === DisconnectReason.badSession) { console.log(`Bad Session File, Please Delete Session and Verifikasi Again`); ptz.logout(); }
else if (reason === DisconnectReason.connectionClosed) { console.log("Connection closed, reconnecting...."); startBotz(); }
else if (reason === DisconnectReason.connectionLost) { console.log("Connection Lost from Server, reconnecting..."); startBotz(); }
else if (reason === DisconnectReason.connectionReplaced) { console.log("Connection Replaced, Another New Session Opened, Please Close Current Session First"); ptz.logout(); }
else if (reason === DisconnectReason.loggedOut) { console.log(`Device Logged Out, Please Verifikasi Again And Run.`); ptz.logout(); }
else if (reason === DisconnectReason.restartRequired) { 
    console.log("Restart Required, Restarting..."); 
    console.clear()
    startBotz(); 
}
else if (reason === DisconnectReason.timedOut) { console.log("Connection TimedOut, Reconnecting..."); startBotz(); }
else ptz.end(`Unknown DisconnectReason: ${reason}|${connection}`)
} if (update.connection == "open" || update.receivedPendingNotifications == "true") {
    //console.log(chalk.white(' ‎ ‎\n'))
    let cxdf = JSON.stringify(ptz.user, null, 2)
    let cxdf2 = cxdf.replace("{", '')
    .replace(/"/g, '');

console.clear()
cfont.say('<- Veemon ->', {
    font: 'chrome',
    align: 'left',
    colors: ['blue','white'],
    background: 'white',
    letterSpacing: 1,
    lineHeight: 1,
    space: false,
    maxLength: '20',
});
 console.log(chalk.blueBright.bold(` ‎ ‎  Veemon - Multi Device • Ziyo Official\n ‎ ‎${chalk.white("Created Only One Dev, No have Team - Ziyo")}`))
    console.log(chalk.white(' ‎ ‎_____________________________________\n'))    
    const cxdf3 = cxdf2.replace("}", '')
    const used = process.memoryUsage();
const cpus = os.cpus().map((cpu) => {
cpu.total = Object.keys(cpu.times).reduce(
(last, type) => last + cpu.times[type],
0,
);
return cpu;
});
const cpu = cpus.reduce(
(last, cpu, _, { length }) => {
last.total += cpu.total;
last.speed += cpu.speed / length;
last.times.user += cpu.times.user;
last.times.nice += cpu.times.nice;
last.times.sys += cpu.times.sys;
last.times.idle += cpu.times.idle;
last.times.irq += cpu.times.irq;
return last;
},
{
speed: 0,
total: 0,
times: {
user: 0,
nice: 0,
sys: 0,
idle: 0,
irq: 0,
},
},
);

var date = new Date();
var jam = date.getHours();
var menit = date.getMinutes();
var detik = date.getSeconds();
var ram = `${formatSize(process.memoryUsage().heapUsed)} / ${formatSize(os.totalmem)}`;
var cpuuuu = os.cpus();
var sisaram = `${Math.round(os.freemem)}`;
var totalram = `${Math.round(os.totalmem)}`;
var persenram = (sisaram / totalram) * 100;
var persenramm = 100 - persenram;
var ramused = totalram - sisaram;

var space = await checkDiskSpace(process.cwd());
var freespace = `${Math.round(space.free)}`;
var totalspace = `${Math.round(space.size)}`;
var diskused = totalspace - freespace;
var neww = performance.now();
var oldd = performance.now();
let timestamp = speed();
let latensi = speed() - timestamp;
var { download, upload } = await checkBandwidth();
let respon = `
 ╭ > ${chalk.bgBlue("[ S E R V E R - U S E D ]")}
 │ ▸ node ver: ${process.version}
 │ ▸ platform: ${os.platform()}
 │ ▸ upload: ${upload}
 │ ▸ download: ${download}
 │ ▸ free disk: ${formatSize(freespace)}
 │ ▸ free ram: ${formatSize(sisaram)} 
 ╰ >\n\n`
 console.log(chalk.bold(respon))
console.log(chalk.white(` ‎ ‎Connected, welcome owner ! ` + chalk.blueBright.bold(cxdf3)))
    
    console.log(chalk.white(' ‎ ‎_____________________________________\n'))
}} catch (err) {
console.log('Error Di Connection.update '+err)
}
})

ptz.ev.on("creds.update", saveCreds);
ptz.getFile = async (PATH, returnAsFilename) => {
let res, filename
const data = Buffer.isBuffer(PATH) ? PATH : /^data:.*?\/.*?;base64,/i.test(PATH) ? Buffer.from(PATH.split`,` [1], 'base64') : /^https?:\/\//.test(PATH) ? await (res = await fetch(PATH)).buffer() : fs.existsSync(PATH) ? (filename = PATH, fs.readFileSync(PATH)) : typeof PATH === 'string' ? PATH : Buffer.alloc(0)
if (!Buffer.isBuffer(data)) throw new TypeError('Result is not a buffer')
const type = await FileType.fromBuffer(data) || {
mime: 'application/octet-stream',
ext: '.bin'
}
if (data && returnAsFilename && !filename) {
  filename = path.join(__dirname, '../tmp/', new Date().getTime() + '.' + type.ext);
  await fs.promises.writeFile(filename, data);
}

return {
res,
filename,
...type,
data,
deleteFile() {
return filename && fs.promises.unlink(filename)
}
}
}

ptz.downloadMediaMessage = async (message) => {
let mime = (message.msg || message).mimetype || ''
let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0]
const stream = await downloadContentFromMessage(message, messageType)
let buffer = Buffer.from([])
for await(const chunk of stream) {
buffer = Buffer.concat([buffer, chunk])}
return buffer} 

ptz.sendContact = async (jid, kon, quoted = '', opts = {}) => {
	let list = []
	for (let i of kon) {
	    list.push({
	    	displayName: await ptz.getName(i),
	    	vcard: `BEGIN:VCARD\nVERSION:3.0\nN:${await ptz.getName(i)}\nFN:${await ptz.getName(i)}\nitem1.TEL;waid=${i.split('@')[0]}:${i.split('@')[0]}\nitem1.X-ABLabel:Mobile\nEND:VCARD`
	    })
	}
	ptz.sendMessage(jid, { contacts: { displayName: `${list.length} Contact`, contacts: list }, ...opts }, { quoted })
    }

ptz.sendFile = async (jid, path, filename = '', caption = '', quoted, ptt = false, options = {}) => {
let type = await ptz.getFile(path, true)
let { res, data: file, filename: pathFile } = type
if (res && res.status !== 200 || file.length <= 65536) {
try { throw { json: JSON.parse(file.toString()) } }
catch (e) { if (e.json) throw e.json }
}
let opt = { filename }
if (quoted) opt.quoted = quoted
if (!type) options.asDocument = true
let mtype = '', mimetype = type.mime, convert
if (/webp/.test(type.mime) || (/image/.test(type.mime) && options.asSticker)) mtype = 'sticker'
else if (/image/.test(type.mime) || (/webp/.test(type.mime) && options.asImage)) mtype = 'image'
else if (/video/.test(type.mime)) mtype = 'video'
else if (/audio/.test(type.mime)) (
convert = await (ptt ? toPTT : toAudio)(file, type.ext),
file = convert.data,
pathFile = convert.filename,
mtype = 'audio',
mimetype = 'audio/ogg; codecs=opus'
)
else mtype = 'document'
if (options.asDocument) mtype = 'document'

let message = {
...options,
caption,
ptt,
[mtype]: { url: pathFile },
mimetype
}
let m
try {
m = await ptz.sendMessage(jid, message, { ...opt, ...options })
} catch (e) {
console.error(e)
m = null
} finally {
if (!m) m = await ptz.sendMessage(jid, { ...message, [mtype]: file }, { ...opt, ...options })
return m
}
}


ptz.sendVideoAsSticker = async (jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
let buffer
if (options && (options.packname || options.author)) {
buffer = await writeExifVid(buff, options)
} else {
buffer = await videoToWebp(buff)
}
await ptz.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
return buffer
}
ptz.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
let quoted = message.msg ? message.msg : message
let mime = (message.msg || message).mimetype || ''
let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0]
const stream = await downloadContentFromMessage(quoted, messageType)
let buffer = Buffer.from([])
for await(const chunk of stream) {
buffer = Buffer.concat([buffer, chunk])
}
let type = await FileType.fromBuffer(buffer)
trueFileName = attachExtension ? (filename + '.' + type.ext) : filename
await fs.writeFileSync(trueFileName, buffer)
return trueFileName
}
const path = require('path');

ptz.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
    let quoted = message.msg ? message.msg : message;
    let mime = (message.msg || message).mimetype || '';
    let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0];
    const stream = await downloadContentFromMessage(quoted, messageType);
    let buffer = Buffer.from([]);
    for await(const chunk of stream) {
        buffer = Buffer.concat([buffer, chunk]);
    }
    let type = await FileType.fromBuffer(buffer);
    let trueFileName = attachExtension ? (filename + '.' + type.ext) : filename;
    let savePath = path.join(__dirname, '../tmp', trueFileName);
    
    await fs.writeFileSync(savePath, buffer);
    return savePath;
};
ptz.sendImageAsSticker = async (jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
let buffer
if (options && (options.packname || options.author)) {
buffer = await writeExifImg(buff, options)
} else {
buffer = await imageToWebp(buff)
}
await ptz.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
return buffer
}

ptz.sendImageAsStickerso = async (jid, path, options = {}, quoted) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
let buffer
if (options && (options.packname || options.author)) {
buffer = await writeExifImg(buff, options)
} else {
buffer = await imageToWebp(buff)
}
await ptz.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
return buffer
}

ptz.sendPoll = (vb, name = '', values = [], selectableCount = 1) => {
return  ptz.sendMessage(vb.chat, {poll: { name, values, selectableCount }})
};

ptz.sendImage = async (jid, path, caption = '', quoted = '', options) => {
let buffer = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
return await ptz.sendMessage(jid, { image: buffer, caption: caption, ...options }, { quoted })
}

ptz.sendText = (jid, text, quoted = '', options) => ptz.sendMessage(jid, { text: text, ...options }, { quoted })
return ptz;
}



function randomNomor(min, max = null){
  if (max !== null) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  } else {
    return Math.floor(Math.random() * min) + 1
  }
}

const bbbbb = randomNomor(1000, 5000)

try {
  if (aksesData.error > 1) {
  console.log(chalk.red.bold("\n[ ! ] - Failure, Kamu Terkena Anti Bajakan, Tidak Dapat Menjawab: code null"))
  process.exit(1)
  }
  
  console.log("    ")

  setTimeout(async () => {
    if (aksesData.akses === 0) {
    console.clear()
  cfont.say('<- Veemon ->', {
  font: 'chrome',
  align: 'left',
  colors: ['blue', 'white'],
  background: 'white',
  letterSpacing: 1,
  lineHeight: 1,
  space: false,
  maxLength: '20',
})

console.log(chalk.blue.bold(` ‎ ‎  Veemon - Multi Device • Download Check\n ‎ Created Only One Dev, No have Team - Dev.`))
console.log(chalk.white(' ‎ ‎_____________________________________\n'))
   console.log(chalk.blue.bold("[ ! ] - Free Script Bot Whatsapp."))
      console.log(chalk.blue.bold("[ ! ] - Official Download Check..."))
      console.log(chalk.bold("Pembuat Sc Dan Share Sc Bot Ini Siapa: "))
      const ccxchs = await question("    ")
      const ccxchs2 = ccxchs.toLowerCase()

      if (ccxchs2.match("ziyo|zio|andrea")) {
        console.log(chalk.blue.bold("Kamu Dapatkan link Sc Ini dari mana: "))
        const ccxchss = await question("  ")
        const ccxchss2 = ccxchss.toLowerCase()

        if (ccxchss2.match("yt|youtube|yutub")) {
          console.log(chalk.blue.bold("Akses Di Terima!"))

          addakses(aksesData.id, idData.id)
          addid(idData.id, "998lI6054l")

          console.log(chalk.blue.bold("Access ID : "+aksesData.id))
          console.log(chalk.bold("Access Success: true"))
          console.log(chalk.bold("[ ! ] - Welcome, awaiting script..."))
          setTimeout(() => {
            startBotz();
          }, 3000)
        } else {
          console.log(chalk.red.bold("[ ! ] - Maaf Kamu tidak mendownload di Link Official"))
          aksesData.error += 1; 
          process.exit(1)
        }
      } else {
        console.log(chalk.red.bold("[ ! ] - Siapa dia?"))
        aksesData.error += 1; 
        process.exit(1)
      }
    } else if (aksesData.akses) {
      if (aksesData.akses === idData.id) {
        console.log(chalk.blue.bold("Access ID : "+aksesData.id))
        console.log(chalk.bold("Access Success: true"))
        console.log(chalk.bold("[ ! ] - Welcome, awaiting script..."))
        setTimeout(() => {
          startBotz();
        }, 3000)
      }
    } else {
      console.log(chalk.blue.bold("[ ! ] - Succes Create Id And Try to Restart !"))
      setTimeout(() => {
        addDbakses(bbbbb)
        addDbid(bbbbb)
      
        process.exit()
      }, 2700)
    }
  }, 3000)
} catch(err) {
  console.log(chalk.blue.bold("[ ! ] - Error, Jangan Ubah Sesuatu Ya, Mohon kembalikan ke semula: "+err))
  process.exit(1)
}


//batas
let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(`Update ${__filename}`)
delete require.cache[file]
require(file)
})
