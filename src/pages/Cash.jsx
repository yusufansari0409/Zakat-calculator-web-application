// import React, { useRef, useState } from 'react'

import React, { useRef } from 'react'
import { BsTrash } from 'react-icons/bs'


const Cash = ({ amount, setAmount }) => {

    // let [amount, setAmount] = useState([])
    // let [cashCount, setCashCount] = useState(null)
    let inputNameRef = useRef(null)
    let inputCashRef = useRef(null)

    console.log(amount)

    function Add() {
        let Name = inputNameRef.current.value.trim()
        let Cash = inputCashRef.current.value.trim()
        let countId = 1

        let obj = {
            id: countId++,
            name: Name,
            cash: Cash,
        }

        let exist = amount.map(value => value.name).includes(Name)
        console.log(exist)
        if (Name === "" || Cash === "") {
            alert("Please fill all fields")
            return
        }
        if (!exist) {
            setAmount(
                [...amount, obj]
            )
        } else {
            alert("Already exist")
        }
        inputNameRef.current.value = ""
        inputCashRef.current.value = ""
    }
    function Delete(index) {
        let update = amount.filter((value, i) => i !== index)
        setAmount(update)
    }



    let total = amount.reduce((acc, count) => {
        return acc + Number(count.cash)
    }, 0)
    let zakat = Math.floor(total * 0.025)





    return (
        <>
            <div className='calculator-page'>
                <div className='page-heading'><h1>Find Zakat of Cash</h1></div>
                <div className='cash-form'>
                    <input type="text" placeholder='Enter your amount source ' ref={inputNameRef} />
                    <input type="number" placeholder='Enter your amount ' ref={inputCashRef} />
                    <button onClick={Add}>Add</button>
                </div>

                <div className='cash-list'>
                    {amount.map((value, index) => {
                        return <p key={index}><span>Name: {value.name}</span><strong>Price: ₹{value.cash}</strong><span><BsTrash className='trash-icon' onClick={() => Delete(index)} /></span></p>
                    })}
                </div>
                <div className='summary-card'>
                    <div><span>Total amount</span><strong>{total}</strong></div>
                    <div><span>Zakat</span><strong>{zakat}</strong></div>
                </div>
            </div>

        </>
    )
}

export default Cash

