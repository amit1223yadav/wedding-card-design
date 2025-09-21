import React from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'


function downloadPNG(node, name='card.png', scale=2){
html2canvas(node, {scale, useCORS:true}).then(canvas=>{
const link = document.createElement('a')
link.download = name
link.href = canvas.toDataURL('image/png')
link.click()
})
}


function downloadPDF(node, name='card.pdf', pageSize='a4'){
html2canvas(node, {scale:2, useCORS:true}).then(canvas=>{
const imgData = canvas.toDataURL('image/png')
const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: pageSize })
const pdfWidth = pdf.internal.pageSize.getWidth()
const pdfHeight = pdf.internal.pageSize.getHeight()
pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
pdf.save(name)
})
}


export default function ExportButtons({previewRef, cardData}){
const onPNG = ()=>{
if(!previewRef.current) return alert('Preview not ready')
downloadPNG(previewRef.current, 'wedding-card.png')
}
const onPDF = ()=>{
if(!previewRef.current) return alert('Preview not ready')
downloadPDF(previewRef.current, 'wedding-card.pdf')
}


const onExportSize = (size)=>{
if(!previewRef.current) return
// size string could be 'A4','Instagram','Story' - handle PNG scaling
if(size==='Instagram') downloadPNG(previewRef.current, 'card-instagram.png', 3)
else if(size==='Story') downloadPNG(previewRef.current, 'card-story.png', 4)
else downloadPDF(previewRef.current, `card-${size}.pdf`, size.toLowerCase())
}


return (
<div className="flex items-center gap-2">
<button onClick={onPNG} className="bg-green-500 text-white px-4 py-2 rounded">Download PNG</button>
<button onClick={onPDF} className="bg-blue-600 text-white px-4 py-2 rounded">Download PDF</button>


<div className="ml-4">Export sizes:</div>
<select className="p-2 border rounded" onChange={(e)=>onExportSize(e.target.value)}>
<option value="A4">A4</option>
<option value="Instagram">Instagram Post</option>
<option value="Story">Instagram Story</option>
</select>
</div>
)
}

