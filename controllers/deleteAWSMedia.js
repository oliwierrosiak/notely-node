import s3Delete from '../s3/s3Delete.js'

async function deleteAWSMedia(req,res)
{
    try
    {
        const key = req.body.link.split(`${process.env.R2_PUBLIC_URL}/`)[1]
        await s3Delete(key)
        res.sendStatus(200)
    }
    catch(ex)
    {
        res.sendStatus(500)
    }
}

export default deleteAWSMedia