import fs from 'fs'
import path from 'path'
import './db/dbConfig.js'
import './server/startServer.js'

const dirs = [
    path.join(process.cwd(),'uploads','boardMedia'),
    path.join(process.cwd(),'uploads','boardMediaTemp'),
    path.join(process.cwd(),'uploads','userImg'),
    path.join(process.cwd(),'uploads','userImgTemp')
]

for(const dir of dirs)
{
    fs.mkdirSync(dir,{recursive:true})
}