import { useEffect, useRef } from "react";

function ImageCard({ image, onPreview, selected, toggleSelect }) {

    const workerRef = useRef(null);

    useEffect(() => {
        workerRef.current = new Worker(
            new URL("../worker.js", import.meta.url)
        );

        return () => {
            workerRef.current.terminate();
        };
    }, []);

    const handleDownload = () => {

        workerRef.current.postMessage({
            url: `https://picsum.photos/id/${image.id}/600/400`,
        });

        workerRef.current.onmessage = (e) => {

            const blob = e.data;

            const link = document.createElement("a");

            link.href = URL.createObjectURL(blob);

            link.download = "watermarked-image.png";

            link.click();
        };
    };

    return (
        <div className="card">
            <input type= "checkbox" checked={selected} onChange={()=>toggleSelect(image.id)}/>
            <img
                src={`https://picsum.photos/id/${image.id}/400/300`}
                alt={image.author}
            />

            <div className="card-footer">
                <p>{image.author}</p>

                <button onClick={onPreview}>
                    Preview
                </button>

                <button onClick={handleDownload}>
                    Download
                </button>
            </div>
        </div>
    );
}

export default ImageCard;