import React from 'react'
import CardHeader from '../Card/CardHeader';
import TransictionCard from '../Card/TransictionCard';
function MyExpense({data}) {
    
  return (
    <div className='w-full bg-white shadow-md rounded-xl px-1 py-3'>
         <CardHeader
          type="Expanses"

         />
    
          {data.map((data) => {
         return (
         <TransictionCard
          key={data._id}
           name={data.category}
           emoji={data.emoji}
           price={data.amount}
           date= {data.date}
           type={data.type}

          />
            );
          })}
      
    </div>
  )
}

export default MyExpense
