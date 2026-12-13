//load the file

async function indexing() {

    //file ko 
    const PDF_PATH = './Node.pdf';
    const pdfLoader = new PDFLoader(PDF_PATH);
    const rawDocs = await pdfLoader.load();

    //chunkcing creatae krana ha 

    const textspiltter = new RescurssiveCharacterTextSplitter({
        chunkSize = CHUNK_SIZE,
        chunkOverlap = CHUNK_OVERLAP,

    });
    const chunckedDocs = await textslplitter.splitDocuments(rawDocs);
    ////ebbeding createa krni ha 

    //    /insert in the verctor eddinggi sectiong

}
indexing();