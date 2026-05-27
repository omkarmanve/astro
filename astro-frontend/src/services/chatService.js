export const getChats=async()=>{

 return fetch(
 "http://localhost:8080/api/chat"
 );

}