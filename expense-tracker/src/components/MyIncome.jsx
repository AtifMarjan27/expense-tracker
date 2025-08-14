import React from 'react'

import TransictionCard from '../Card/TransictionCard';
import CardHeader from '../Card/CardHeader';

function MyIncome({data}) {
   

  return (
    <div className='w-full bg-white shadow-md rounded-xl px-2 py-3'>
             <CardHeader type="Income"/>
       
             {data.map((data,) => {
               
        return (
          <TransictionCard
          key={data._id}
           name={data.outsource}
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

export default MyIncome
