function AstrologerCard({astro}){

return(

<div style={{
border:"1px solid #ddd",
padding:"20px",
margin:"10px",
borderRadius:"10px"
}}>

<h3>{astro.name}</h3>

<p>
Experience:
{astro.experience} years
</p>

<p>
Price:
₹{astro.pricePerMinute}/min
</p>

<button>
Chat Now
</button>

</div>

)

}

export default AstrologerCard;