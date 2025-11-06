import React, { useState } from 'react'

function Comments() {
    const[comments,setComments]=useState([]);
const[input,setInput]=useState("");
const handlesubmit=(e)=>{
    e.preventDefault();
    if(input.trim()==="")return;
    const newComment={
        id:Date.now(),
        text:input,
        time:new Date().toLocaleString()

    }
    setComments([newComment,...comments]);
    setInput(" ")
}
const handleDelete=(id)=>{
    setComments(comments.filter((comment)=>comment.id!==id))
}
  return (
    <div className='mt-8'> 
    <h2 className='text-xl font-semibold mb-3'>Comments ({comments.length})</h2>
    <form onSubmit={handlesubmit}>
        <input type="text" placeholder='Share your thoughts ...' value={input}  onChange={(e)=>setInput(e.target.value)} className='flex-1 border border-gray-300
         rounded-l-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'/>
        <button className='bg-blue-600 text-white p-2 rounded-r-lg hover:bg-blue-800 transition' type="submit"> 
            Post
        </button>
    </form>
      <ul>
        {comments.length===0 && (<p className='text-gray-500 italic'>No comments yet. Be the first to share your thoughts!</p>)}
        {comments.map((comment)=>(
            <li className='bg-gray-50 border border-gray-200 rounded-xl p-3 flex justify-between ' key={comment.id}>
                <div>
                <p className='text-gray-800'>{comment.text}</p>
                <p className='text-sm text-gray-600 mt-1'>{comment.time}</p>
                </div>
                <button className='text-red-500 hover:text-red-700 text-sm ml-4' onClick={()=>handleDelete(comment.id)}>Delete</button>
            </li>
        ))}
      </ul>
    </div>
  )
}

export default Comments
