function GroupCard({group}){

return(

<div className="card">

<h2>{group.name}</h2>

<p>{group.members.length} Members</p>

<p>Total ₹ {group.total}</p>

</div>

)

}

export default GroupCard;