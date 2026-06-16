import ImageCard from './components/ImageCard';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
//import {FixedSizeGrid as Grid} from "react-window"
//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'
import { useEffect, useState } from 'react';
import './App.css'
//import { images } from './utils';


//const isAllSelected = images.length>0 && selectedImages.length === images.length;

function App() {
const [images, setImages ]=useState([]);
const [selectedImage, setSelectedImage]= useState(null);
const [selectedImages, setSelectedImages]= useState([]);

useEffect(()=>{
  fetch("https://picsum.photos/v2/list?page=1&limit=100").then((res)=>res.json()).then((data)=>{setImages(data);});
},[]);
 const toggleSelection = (id)=>{
  setSelectedImages((prev)=>
  prev.includes(id)?prev.filter((imgId)=>imgId!==id):[...prev, id]
  );
 };

 const isAllSelected = images.length > 0 && selectedImages.length === images.length;
 
 const downloadSelected = async()=>{
  const zip =new JSZip();

  for (const id of selectedImages){
    const response = await fetch(`https://picsum.photos/id/${id}/600/400`);
    const blob = await response.blob();
    zip.file(`image-${id}.jpg`,blob);
  }
  const content =await zip.generateAsync({type:"blob"});
  saveAs(content,"selected-images.zip")
 }
  return (
    <>
    <div>
        <h1>My Image Gallery</h1>
   <div>
    <input type="checkbox"
    checked={isAllSelected}
    onChange={(e)=>{
      if(e.target.checked){
        setSelectedImages(images.map((img)=>img.id));
      }else{
        setSelectedImages([]);
      }
    }} />
    <label>Select All</label>
   </div>
  
     <div className='gallery'>
      
        {images.map((image)=>(
          <ImageCard
         key={image.id} 
        image={image}
        onPreview={()=>setSelectedImage(image)}
        selected={selectedImages.includes(image.id)}
        toggleSelect={toggleSelection}/>
          ))}
        </div>
         </div>


         {selectedImages.length>0 &&(
          <div className='bottom-tray'>
            <p>{selectedImages.length}selected</p>
            <button onClick={downloadSelected}>Download Selected</button>
          </div>
         )}


         {selectedImage &&(
          <div className='modal' onClick={()=>setSelectedImage(null)}>
            <img src= {`https://picsum.photos/id/${selectedImage.id}/800/600`}alt=""/>
          </div>
         )}
    </>
  )
}

export default App
