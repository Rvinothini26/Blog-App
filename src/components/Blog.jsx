import React from 'react'

function Blog() {
  return (
    <div className='min-h-screen bg-gray-200 text-gray-900 p-6'>
      <div className ="max-w-3xl mx-auto">
<h1 className='text-3xl font-bold mb-8 text-center'>My Blog</h1>
     <article className='bg-white p-6 rounded-2xl shadow-md'>
<h2 className='text-2xl font-semibold mb-3'>The Impact of Social Media on Our Lives</h2>
    <p className='text-gray-800 mb-6 leading-relaxed' >Social media has become an essential part of our daily lives. From sharing memories to 
        staying informed, platforms like Instagram, Twitter and Facebook connect billions of people across the world instantly.</p>
    <p className='text-gray-800 mb-6 leading-relaxed'>While social media offers great opportunities for learning and communication, it also brings challenges like distraction, comparison,
         and misinformation. Using it mindfully helps maintain a healthy digital balance.
        </p>
    
    <p className='text-gray-800 mb-6 leading-relaxed'>The key is not to avoid social media completely, but to use it in ways that add values to our lives building connections,
         sharing positivity, and staying informed responsibly.
    </p>
     </article>
     
     
      </div>
    </div>
  )
}

export default Blog
