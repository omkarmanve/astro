export const getUser=()=>{

const user=localStorage.getItem("user")

return user ? JSON.parse(user):null

}

export const isAdmin=()=>{

return getUser()?.role==="ADMIN"

}

export const isAstrologer=()=>{

return getUser()?.role==="ASTROLOGER"

}

export const isUser=()=>{

return getUser()?.role==="USER"

}