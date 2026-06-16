self.onmessage = async (e)=>{
    const{url}=e.data;
    const response =await fetch(url);
    const blob =await response.blob();

    const imgBitmap= await createImageBitmap(blob);

    const canvas = new OffscreenCanvas(
        imgBitmap.width,
        imgBitmap.height
    );

    const ctx = canvas.getContext("2d");
    ctx.drawImage(imgBitmap,0,0);

    ctx.font= "50px Arial";
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fillText("celebrare", 30, 80);

    const finalBlob = await canvas.convertToBlob();
    self.postMessage(finalBlob);
}