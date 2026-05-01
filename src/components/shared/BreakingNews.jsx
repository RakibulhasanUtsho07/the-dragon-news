import React from 'react'
import Marquee from 'react-fast-marquee'

function BreakingNews() {
    const breakingNewses = [
  {
    "id": 1,
    "title": "Introduction to Quantum Physics"
  },
  {
    "id": 2,
    "title": "Advanced Web Development"
  },
  {
    "id": 3,
    "title": "The Art of Renaissance Painting"
  }
]
  return (
    <div className='container mx-auto flex p-3  bg-gray-200 rounded'>
      <button className='btn bg-red-900 text-white font-medium'>Latest News</button>
      <Marquee pauseOnHover={true}>
        {
            breakingNewses.map((news, ind) => <p key={ind} > {news.title}</p>)
        }
      </Marquee>
    </div>
  )
}

export default BreakingNews
