import s3Upload from "../s3/s3Upload.js"
import imgCompressor from "../sharp/imgCompressor.js"
import tempCleaner from "../helpers/boardMediaTempCleaner.js"
import videoCompressor from "../videoCompressor/videoCompressor.js"

async function postBoardImg(req,res)
{
    // try
    // {
        let file
        if(req.file.mimetype.includes('image/'))
        {
            file = await imgCompressor(req.file,'boardMedia')
        }
        else if(req.file.mimetype.includes('video/'))
        {
            file = await videoCompressor(`${req.file.destination}${req.file.filename}`,`uploads/boardMedia/${req.file.filename}`,req.file)
        }
        else
        {
            throw new Error()
        }
        console.log(file.path)
        await s3Upload(file.path,`boardMedia/${file.filename}${file.extension}`,file.mimetype)
        const link = `${process.env.R2_PUBLIC_URL}/boardMedia/${file.filename}${file.extension}`
        res.status(200).json({link,mimetype:file.mimetype})
        tempCleaner('boardMediaTemp','boardMedia')
    // }
    // catch(ex)
    // {
    //     console.log(ex)
    //     res.sendStatus(500)
    // }
}

export default postBoardImg