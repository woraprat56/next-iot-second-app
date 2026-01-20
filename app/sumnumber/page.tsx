"use client"

import { useState } from 'react';

export default function Sumnumber() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [result, setResult] = useState<string | null>("0.00");

    const calculateSum = () => {
        const sum  = num1 + num2;
        setResult(sum.toFixed(2));
    }
    const reset = () => {
        setNum1(0);
        setNum2(0);
        setResult("0.00");
    }

  return (
    <>
    <h1 className='text-center text-3xl font-bold'>
      Sum Number Page
    </h1>
    <hr className='my-10'/>
    <label htmlFor="" className='ml-10'>ป้อนจัวเลขที่ 1</label>
    <input value={num1} onChange={(e)=>setNum1(parseFloat(e.target.value))}
            type="number" className='border border-black mx-5 p-1 rounded'/>
    <br />
    <label htmlFor="" className='ml-10'>ป้อนจัวเลขที่ 2</label>
    <input value={num2} onChange={(e)=>setNum2(parseFloat(e.target.value))}
            type="number" className='border border-black mx-5 p-1 rounded'/>
    <br />
    <button onClick={calculateSum} 
            className='bg-blue-500 text-white px-4 py-2 rounded ml-10'>
      คำนวณผลลัพท์
    </button>
    <button onClick={reset} 
            className='bg-red-500 text-white px-4 py-2 rounded ml-10'>
      รีเซ็ต
    </button>
    <hr className='my-10'/>
    <h2 className='ml-10 text-2xl font-semibold'>
      ผลลัพท์ : {result}
    </h2>
    </>
  )
}