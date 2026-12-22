import React, { useRef, useState } from 'react'
import { BiTrash } from 'react-icons/bi'



const Silver = ({ silver, setSilver }) => {

    let highQuality = 165
    let mediumQuality = 158
    let lowQuality = 152

    // let [silver, setSilver] = useState([])
    let [selectedPrice, setSelectedPrice] = useState(0)
    let [seletedQuality, setSeletedQuality] = useState("")

    let inputSilverName = useRef(null)
    let inputSilverGram = useRef(null)


    function countSilver() {


        let Name = inputSilverName.current.value.trim()
        let Gram = Number(inputSilverGram.current.value)
        let countId = 1


        let obj = {
            id: countId++,
            name: Name,
            gram: Gram,
            selectedPrice: selectedPrice,
            price: selectedPrice * Gram
        }
        if (Name !== "" && Gram !== "" && selectedPrice !== 0) {
            setSilver([...silver, obj])
        } else {
            alert("Please enter all details")
        }
        inputSilverName.current.value = ""
        inputSilverGram.current.value = ""
        setSelectedPrice(0)

    }

    function Delete(index) {
        let update = silver.filter((v, i) => i !== index)
        setSilver(update)
    }

    let total = silver.reduce((acc, count) => {
        return acc + Number(count.price)
    }, 0)
    let zakat = Math.floor(total * 0.025)
    return (
        <div className='calculator-page'>
            <div className='page-heading'><h1>Find Zakat of Silver</h1></div>
            <div className='quality-options'>
                <button className={`silver-Btn ${seletedQuality === "24k" ? "bg-green-600 text-white" : "bg-gray-300"}`} onClick={() => {
                    setSelectedPrice(highQuality)
                    setSeletedQuality("24k")
                }}>24k: ₹{highQuality}</button>
                <button className={`silver-Btn ${seletedQuality === "22k" ? "bg-green-600 text-white" : "bg-gray-300"}`} onClick={() => {
                    setSelectedPrice(mediumQuality)
                    setSeletedQuality("22k")
                }}>22k: ₹{mediumQuality}</button>
                <button className={`silver-Btn ${seletedQuality === "18k" ? "bg-green-600 text-white" : "bg-gray-300"}`} onClick={() => {
                    setSelectedPrice(lowQuality)
                    setSeletedQuality("18k")
                }}>18k: ₹{lowQuality}</button>
            </div>
            <h2 className='selected-quality'>Selected Quality: {seletedQuality + ` ₹` + selectedPrice}</h2>
            <div className='calculator-form'>
                <input type="text" ref={inputSilverName} placeholder='Enter silver name' />
                <input type="number" ref={inputSilverGram} placeholder='Enter silver gram' />
                <button onClick={countSilver}>Check</button>
            </div>
            <div className='item-list'>
                {
                    silver.map((item, index) => {
                        return (
                            <div key={index}>
                                <p> <span>Silver name: {item.name}</span></p>
                                <p> <span>Silver wieght: {item.gram}g</span> </p>
                                <p><span>Per gram silver price: {item.selectedPrice}</span></p>
                                <p> <span>Total silver price: ₹{item.price}</span> </p>
                                <BiTrash className='trash-icon' onClick={() => Delete(index)} />
                            </div>
                        )
                    })
                }
                <div className='summary-card'>
                    <div><span>Total amount</span><strong>₹{total}</strong></div>
                    <div><span>Zakat</span><strong>{zakat}</strong></div>
                </div>
            </div>
        </div>
    )
}

export default Silver           
